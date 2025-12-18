const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

//config-joining
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: (req, file) => "wanderlust_DEV",
    allowedFormats: async (req, file) => {
      return "jpeg", "png", "jpg";
    },
  },
});

module.exports = {
  cloudinary,
  storage,
};
