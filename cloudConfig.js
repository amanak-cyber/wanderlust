const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const uploadToCloudinary = (req, res, next) => {
  if (!req.file) return next();
  console.log("2. file mili, size:", req.file.size);

  const stream = cloudinary.uploader.upload_stream(
    { folder: "wanderlust_DEV", allowed_formats: ["png", "jpg", "jpeg"], timeout: 60000 },
    (err, result) => {
      if (err) {
        console.log("UPLOAD ERROR:", err);
        return next(err);
      }
      console.log("3. upload done:", result.secure_url);
      req.file.path = result.secure_url;
      req.file.filename = result.public_id;
      next();
    }
  );
  stream.end(req.file.buffer);
};

module.exports = { cloudinary, uploadToCloudinary };