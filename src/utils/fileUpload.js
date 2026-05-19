// src/utils/fileUpload.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ensureDirExists = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};

const createStorage = (folderName) => {
    const baseUploadsDir = path.join(__dirname, '../public/uploads/');
    ensureDirExists(baseUploadsDir); // Ensure base uploads directory exists

    const specificFolderDir = path.join(baseUploadsDir, folderName);
    ensureDirExists(specificFolderDir); // Ensure specific folder exists

    return multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, specificFolderDir);
        },
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const extension = path.extname(file.originalname);
            cb(null, `${file.fieldname}-${uniqueSuffix}${extension}`);
        }
    });
};

const imageFileFilter = (req, file, cb) => {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|JPG|jpeg|JPEG|png|PNG|gif|GIF|webp|WEBP)$/)) {
        req.fileValidationError = 'Only image files (jpg, jpeg, png, gif, webp) are allowed!';
        return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
};

const createUploader = (folderName, fieldOptions = { type: 'single', fieldName: 'image' }) => {
    const storage = createStorage(folderName);
    const upload = multer({
        storage: storage,
        fileFilter: imageFileFilter,
        limits: { fileSize: 1024 * 1024 * 10 } // 10MB limit per file
    });

    if (fieldOptions.type === 'array') {
        return upload.array(fieldOptions.fieldName, fieldOptions.maxCount || 5); // Default max 5 files for array
    }
    return upload.single(fieldOptions.fieldName); // Default to single file upload
};

// Define specific uploaders
const uploadProfilePic = createUploader('profile-pics', { type: 'single', fieldName: 'Image' });
const uploadAboutUsImage = createUploader('about-us', { type: 'array', fieldName: 'Images', maxCount: 5 });
const uploadAdvisorImage = createUploader('advisors', { type: 'single', fieldName: 'Image' });
const uploadCampaignImage = createUploader('campaigns', { type: 'array', fieldName: 'Images', maxCount: 5 });
// Add more uploaders if needed for other entities/fields

const deleteUploadedFileHelper = (filePathRelativeToUploads) => {
    if (!filePathRelativeToUploads) return;
    // filePathRelativeToUploads is expected to be like 'profile-pics/image.jpg'
    // or '/profile-pics/image.jpg'
    const cleanPath = filePathRelativeToUploads.startsWith('/') ? filePathRelativeToUploads.substring(1) : filePathRelativeToUploads;
    const fullPath = path.join(__dirname, '../public/uploads/', cleanPath);

    fs.unlink(fullPath, (err) => {
        if (err && err.code !== 'ENOENT') { // ENOENT means file not found, which is fine if already deleted
            console.error(`Failed to delete file: ${fullPath}`, err);
        } else if (!err) {
            // console.log(`Deleted file: ${fullPath}`);
        }
    });
};

const deleteMultipleFilesHelper = (filePathsArray) => {
    if (!filePathsArray || !Array.isArray(filePathsArray)) return;
    filePathsArray.forEach(filePath => {
        // Assuming filePathsArray contains paths like '/uploads/campaigns/image1.jpg'
        // We need to strip '/uploads/' to match filePathRelativeToUploads format
        if (filePath && typeof filePath === 'string' && filePath.startsWith('/uploads/')) {
            deleteUploadedFileHelper(filePath.substring('/uploads/'.length));
        } else if (filePath && typeof filePath === 'string') {
             deleteUploadedFileHelper(filePath); // If path is already relative to uploads dir
        }
    });
};


module.exports = {
    uploadProfilePic,
    uploadAboutUsImage,
    uploadAdvisorImage,
    uploadCampaignImage,
    deleteUploadedFileHelper,
    deleteMultipleFilesHelper
};