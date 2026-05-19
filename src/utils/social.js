// src/utils/social.js
const { OAuth2Client } = require('google-auth-library');
const fetch = require('node-fetch');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Verify Google ID token from client (Google Identity Services).
 * Returns { email, name, picture, sub, email_verified }.
 */
async function verifyGoogleIdToken(idToken) {
  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID
  });
  const payload = ticket.getPayload();
  return {
    email: payload.email,
    name: payload.name,
    picture: payload.picture,
    sub: payload.sub,
    email_verified: payload.email_verified
  };
}

/**
 * Verify Facebook access token via Graph API.
 * We request email and picture; if email not granted, we return null email.
 * Returns { id, name, email, picture }.
 */
async function verifyFacebookAccessToken(accessToken) {
  const fields = 'id,name,email,picture.type(large)';
  const url = `https://graph.facebook.com/me?fields=${fields}&access_token=${accessToken}`;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Facebook token verify failed: ${text}`);
  }
  const data = await res.json();
  return {
    id: data.id,
    name: data.name,
    email: data.email || null,
    picture: data?.picture?.data?.url || null
  };
}

module.exports = {
  verifyGoogleIdToken,
  verifyFacebookAccessToken
};
