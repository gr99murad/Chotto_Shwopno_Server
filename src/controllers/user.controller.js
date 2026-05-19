// src/controllers/user.controller.js
const User = require('../models/user.model');
const { deleteUploadedFileHelper } = require('../utils/fileUpload');

// --- User Management (Admin & Self) ---
const createUserByAdmin = async (req, res, next) => { // For Admin to create users
    const { Email, Password, Name, PhoneNumber, Role = 'User' } = req.body;
    try {
        const existingUser = await User.findByEmail(Email);
        if (existingUser) {
            return res.status(409).json({ success: false, message: 'User already exists with this email.' });
        }
        const userData = { ...req.body, Role }; // Admin can set role
         if (req.file) {
            userData.Image = `/uploads/profile-pics/${req.file.filename}`;
        }
        const user = await User.create(userData);
        res.status(201).json({ success: true, message: 'User created successfully by admin.', data: user });
    } catch (error) {
        if (req.file && error.code !== 'ER_DUP_ENTRY') {
             deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
        }
        next(error);
    }
};

const getAllUsers = async (req, res, next) => { // Admin only
    try {
        const users = await User.findAll();
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        next(error);
    }
};

const getUserById = async (req, res, next) => {
    const userIdToGet = parseInt(req.params.id, 10);
    const loggedInUser = req.user;
    try {
        // Admin can get any user, regular user can only get their own profile
        if (loggedInUser.Role !== 'Admin' && loggedInUser.UniqueID !== userIdToGet) {
            return res.status(403).json({ success: false, message: 'Forbidden: You are not authorized to view this profile.' });
        }
        const user = await User.findById(userIdToGet);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

const updateUser = async (req, res, next) => {
    const userIdToUpdate = parseInt(req.params.id, 10);
    const loggedInUser = req.user;
    const updateData = { ...req.body };

    try {
        // Admin can update any user. Regular user can only update their own profile.
        if (loggedInUser.Role !== 'Admin' && loggedInUser.UniqueID !== userIdToUpdate) {
            return res.status(403).json({ success: false, message: 'Forbidden: You can only update your own profile.' });
        }

        // If not admin, user cannot change their role.
        if (loggedInUser.Role !== 'Admin' && updateData.Role) {
            delete updateData.Role; // Prevent non-admins from changing role
        }
        // Admin should not accidentally demote themselves unless through a dedicated mechanism
        if (loggedInUser.UniqueID === userIdToUpdate && loggedInUser.Role === 'Admin' && updateData.Role && updateData.Role !== 'Admin') {
             return res.status(403).json({ success: false, message: "Admins cannot change their own role to non-admin via this endpoint."});
        }

        const currentUserData = await User.findById(userIdToUpdate);
        if (!currentUserData) {
            if (req.file) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`); // Cleanup if new image uploaded for non-existent user
            return res.status(404).json({ success: false, message: 'User to update not found.' });
        }

        let oldImagePath = currentUserData.Image;
        if (req.file) {
            updateData.Image = `/uploads/profile-pics/${req.file.filename}`;
        } else if (updateData.Image === null || updateData.Image === '') { // Client explicitly wants to remove image
            updateData.Image = null;
        }


        const updatedUser = await User.updateById(userIdToUpdate, updateData);
        if (!updatedUser) {
            // If update failed but a new image was uploaded, delete new image
            if (req.file && updateData.Image !== oldImagePath) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
            return res.status(404).json({ success: false, message: 'User not found or no changes applied.' });
        }
        // If update was successful and a new image was uploaded, delete the old one (if different)
        if (req.file && oldImagePath && oldImagePath !== updatedUser.Image) {
            deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
        }
        // If image was explicitly removed and there was an old image.
        if (updateData.Image === null && oldImagePath) {
            deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
        }

        res.status(200).json({ success: true, message: 'User updated successfully.', data: updatedUser });
    } catch (error) {
        if (req.file) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`); // Cleanup on generic error
        next(error);
    }
};

const deleteUser = async (req, res, next) => { // Admin only
    const userIdToDelete = parseInt(req.params.id, 10);
    const loggedInUser = req.user;

    if (loggedInUser.UniqueID === userIdToDelete) {
        return res.status(403).json({ success: false, message: 'Forbidden: You cannot delete your own account.' });
    }

    try {
        const userToDelete = await User.findById(userIdToDelete);
        if (!userToDelete) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        const success = await User.deleteById(userIdToDelete);
        if (!success) { // Should not happen if findById worked, but good check
            return res.status(500).json({ success: false, message: 'Failed to delete user.' });
        }

        if (userToDelete.Image) {
            deleteUploadedFileHelper(userToDelete.Image.replace('/uploads/', ''));
        }
        res.status(200).json({ success: true, message: 'User deleted successfully.' });
    } catch (error) {
        next(error);
    }
};

// --- Volunteer Specific ---
// POST /api/v1/volunteers (User registers themselves as volunteer)
const registerAsVolunteer = async (req, res, next) => {
    const userId = req.user.UniqueID; // Logged-in user
    try {
        const updatedUser = await User.updateById(userId, { Volunteer: true });
        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'User not found or failed to update volunteer status.' });
        }
        res.status(200).json({ success: true, message: 'Successfully registered as volunteer.', data: updatedUser });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/volunteers (Publicly get all volunteers)
const getAllVolunteers = async (req, res, next) => {
    try {
        const volunteers = await User.findVolunteers();
        res.status(200).json({ success: true, data: volunteers });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/volunteers/:id (Publicly get single volunteer)
const getVolunteerById = async (req, res, next) => {
    const volunteerId = parseInt(req.params.id, 10);
    try {
        const volunteer = await User.findVolunteerById(volunteerId);
        if (!volunteer) {
            return res.status(404).json({ success: false, message: 'Volunteer not found.' });
        }
        res.status(200).json({ success: true, data: volunteer });
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/volunteers/:id (Admin updates volunteer info, or user updates their own volunteer flag/details)
const updateVolunteer = async (req, res, next) => {
    // This is essentially updateUser, but context is "volunteer".
    // The route indicates it's about volunteer status.
    // If req.body contains fields like { Volunteer: false }, it allows un-volunteering.
    // Admin can update any, user can update self.
    // We can reuse updateUser, or have specific logic here. For simplicity, let's make it clear.
    const volunteerIdToUpdate = parseInt(req.params.id, 10);
    const loggedInUser = req.user;
    const { Volunteer, ...otherDetails } = req.body; // Separate Volunteer flag from other user details

    if (loggedInUser.Role !== 'Admin' && loggedInUser.UniqueID !== volunteerIdToUpdate) {
        return res.status(403).json({ success: false, message: 'Forbidden: You can only update your own volunteer status/details.' });
    }

    const updatePayload = { ...otherDetails };
    if (Volunteer !== undefined) { // Allow explicitly setting volunteer status true/false
        updatePayload.Volunteer = Volunteer;
    }
    // Image handling similar to updateUser
    let oldImagePath;
    try {
        const currentVolunteer = await User.findById(volunteerIdToUpdate);
        if (!currentVolunteer || (Volunteer !== undefined && !currentVolunteer.Volunteer && !Volunteer)) {
             // Trying to update a non-volunteer, or unflag an already unflagged user
            if (req.file) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
            return res.status(404).json({ success: false, message: 'Volunteer not found or status unchanged.'});
        }
        oldImagePath = currentVolunteer.Image;
        if (req.file) {
            updatePayload.Image = `/uploads/profile-pics/${req.file.filename}`;
        } else if (updatePayload.Image === null || updatePayload.Image === '') {
            updatePayload.Image = null;
        }


        const updatedVolunteer = await User.updateById(volunteerIdToUpdate, updatePayload);
        if (!updatedVolunteer) {
            if (req.file && updatePayload.Image !== oldImagePath) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
            return res.status(404).json({ success: false, message: 'Volunteer not found or update failed.' });
        }
        if (req.file && oldImagePath && oldImagePath !== updatedVolunteer.Image) {
            deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
        }
        if (updatePayload.Image === null && oldImagePath) {
             deleteUploadedFileHelper(oldImagePath.replace('/uploads/', ''));
        }
        res.status(200).json({ success: true, message: 'Volunteer details updated.', data: updatedVolunteer });
    } catch (error) {
        if (req.file) deleteUploadedFileHelper(`profile-pics/${req.file.filename}`);
        next(error);
    }
};

// DELETE /api/v1/volunteers/:id (Admin removes volunteer status, or user un-volunteers themselves)
const deleteVolunteer = async (req, res, next) => {
    // This usually means setting Volunteer = false, not deleting the user.
    const volunteerIdToUpdate = parseInt(req.params.id, 10);
    const loggedInUser = req.user;

    if (loggedInUser.Role !== 'Admin' && loggedInUser.UniqueID !== volunteerIdToUpdate) {
        return res.status(403).json({ success: false, message: 'Forbidden: You can only unregister yourself or require admin rights.' });
    }
    try {
        const user = await User.findById(volunteerIdToUpdate);
        if (!user || !user.Volunteer) {
            return res.status(404).json({ success: false, message: 'User is not a volunteer or not found.' });
        }
        const updatedUser = await User.updateById(volunteerIdToUpdate, { Volunteer: false });
        res.status(200).json({ success: true, message: 'Volunteer status removed (unregistered).', data: updatedUser });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/blood-donors (Publicly get all blood donors)
const getAllBloodDonors = async (req, res, next) => {
    try {
        const donors = await User.findBloodDonors();
        res.status(200).json({ success: true, data: donors });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/blood-donors/:id (Publicly get single blood donor)
const getBloodDonorById = async (req, res, next) => {
    const donorId = parseInt(req.params.id, 10);
    try {
        const donor = await User.findBloodDonorById(donorId);
        if (!donor) {
            return res.status(404).json({ success: false, message: 'Blood donor not found.' });
        }
        res.status(200).json({ success: true, data: donor });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createUserByAdmin,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    registerAsVolunteer,
    getAllVolunteers,
    getVolunteerById,
    updateVolunteer,
    deleteVolunteer,
    getAllBloodDonors,
    getBloodDonorById,
};