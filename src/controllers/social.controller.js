// src/controllers/social.controller.js
const crypto = require('crypto');
const User = require('../models/user.model');
const { generateToken } = require('../utils/auth');
const { verifyGoogleIdToken, verifyFacebookAccessToken } = require('../utils/social');

function randomPassword() {
  return crypto.randomBytes(24).toString('hex');
}

/**
 * POST /api/v1/auth/google
 * body: { idToken: string }
 */
const googleLogin = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, message: 'idToken is required.' });
    }

    const g = await verifyGoogleIdToken(idToken);
    if (!g?.email) {
      return res.status(400).json({ success: false, message: 'Google account has no email.' });
    }

    // 1) Find by provider id
    let user = await User.findByGoogleId(g.sub);

    // 2) If not found, link by email or create new
    if (!user) {
      const byEmail = await User.findByEmail(g.email);
      if (byEmail) {
        await User.updateById(byEmail.UniqueID, {
          GoogleID: g.sub,
          Image: byEmail.Image || g.picture || null,
          Name: byEmail.Name || g.name || 'Google User'
        });
        user = await User.findById(byEmail.UniqueID);
      } else {
        const created = await User.create({
          Name: g.name || 'Google User',
          PhoneNumber: null,
          Email: g.email,
          Password: randomPassword(),
          Gender: null,
          Location: null,
          TeacherOrStudentID: null,
          BloodDonor: false,
          Volunteer: false,
          Image: g.picture || null,
          Role: 'User',
          GoogleID: g.sub
        });
        user = await User.findById(created.UniqueID);
      }
    }

    const token = generateToken({ userId: user.UniqueID, email: user.Email, role: user.Role });

    // never leak password
    if (user.Password) delete user.Password;

    return res.status(200).json({
      success: true,
      message: 'Google login successful.',
      data: { user, token }
    });
  } catch (err) {
    console.error('[GOOGLE LOGIN] Error:', err);
    next(err);
  }
};

/**
 * POST /api/v1/auth/facebook
 * body: { accessToken: string }
 *
 * NOTE: To keep DB simple (Email NOT NULL UNIQUE), we require email permission.
 * If email is missing, we reject with 400 and ask client to request email scope.
 */
const facebookLogin = async (req, res, next) => {
  try {
    const { accessToken } = req.body;
    if (!accessToken) {
      return res.status(400).json({ success: false, message: 'accessToken is required.' });
    }

    const fb = await verifyFacebookAccessToken(accessToken);

    if (!fb.email) {
      return res.status(400).json({
        success: false,
        message: 'Facebook did not provide an email. Please grant email permission and try again.'
      });
    }

    // 1) Find by provider id
    let user = await User.findByFacebookId(fb.id);

    // 2) If not found, link by email or create new
    if (!user) {
      const byEmail = await User.findByEmail(fb.email);
      if (byEmail) {
        await User.updateById(byEmail.UniqueID, {
          FacebookID: fb.id,
          Image: byEmail.Image || fb.picture || null,
          Name: byEmail.Name || fb.name || 'Facebook User'
        });
        user = await User.findById(byEmail.UniqueID);
      } else {
        const created = await User.create({
          Name: fb.name || 'Facebook User',
          PhoneNumber: null,
          Email: fb.email, // required as per our policy above
          Password: randomPassword(),
          Gender: null,
          Location: null,
          TeacherOrStudentID: null,
          BloodDonor: false,
          Volunteer: false,
          Image: fb.picture || null,
          Role: 'User',
          FacebookID: fb.id
        });
        user = await User.findById(created.UniqueID);
      }
    }

    const token = generateToken({ userId: user.UniqueID, email: user.Email, role: user.Role });

    if (user.Password) delete user.Password;

    return res.status(200).json({
      success: true,
      message: 'Facebook login successful.',
      data: { user, token }
    });
  } catch (err) {
    console.error('[FACEBOOK LOGIN] Error:', err);
    next(err);
  }
};

module.exports = {
  googleLogin,
  facebookLogin
};
