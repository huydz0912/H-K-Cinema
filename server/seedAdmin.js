// seedAdmin.js
const mongoose = require('mongoose');
const User = require('./src/models/user');
require('dotenv').config();

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Kết nối MongoDB thành công');

    // Xoá admin cũ nếu tồn tại
    await User.deleteMany({ role: 'superadmin' });
    console.log('🗑️ Đã xoá admin cũ');

    // Thêm admin mới
    const admin = new User({
      name: 'Admin',
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123', // nhớ min length >= 7
      phone: '0000000000', // để tránh null bị trùng unique
      role: 'superadmin',
    });

    await admin.save();
    console.log('✅ Seed admin thành công:', admin);

    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Lỗi khi seed admin:', err);
    mongoose.connection.close();
  }
}

seedAdmin();
