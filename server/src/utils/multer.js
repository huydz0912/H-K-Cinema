const fs = require('fs');
const multer = require('multer');
const path = require('path');

const storage = subPath => {
  const uploadDir = path.join(__dirname, `../../uploads/${subPath}`);
  // ✅ Tự tạo thư mục nếu chưa có
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  return multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  });
};

const upload = subPath =>
  multer({
    storage: storage(subPath),
    fileFilter: (req, file, cb) => {
      const allowed = ['image/png', 'image/jpg', 'image/jpeg'];
      if (allowed.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('❌ Chỉ cho phép .png, .jpg, .jpeg!'), false);
      }
    },
  });

module.exports = upload;
