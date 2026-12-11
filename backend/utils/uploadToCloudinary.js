// backend/utils/uploadToCloudinary.js
const cloudinary = require('../config/cloudinary');

/**
 * Uploads a Multer file buffer to Cloudinary.
 * @param {Buffer} fileBuffer - The file buffer from Multer.
 * @param {string} folder - Cloudinary folder name.
 * @returns {Promise<string>} - The secure URL of the uploaded image.
 */
const uploadToCloudinary = (fileBuffer, folder = 'resell-nitrr') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

module.exports = uploadToCloudinary;
