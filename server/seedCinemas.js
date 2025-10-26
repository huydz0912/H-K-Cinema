// server/seedCinemas.js
const mongoose = require('mongoose');
const Cinema = require('./src/models/cinema');
require('dotenv').config();

// Hàm tạo seats (rows x cols)
function generateSeats(rows, cols) {
  return Array.from(
    { length: rows },
    () => Array.from({ length: cols }, () => 0) // 0 = ghế trống
  );
}

async function seedCinemas() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Kết nối MongoDB thành công');

    await Cinema.deleteMany({});
    console.log('🗑️ Đã xóa dữ liệu cũ trong collection cinemas');

    await Cinema.insertMany([
      {
        name: 'CGV Vincom',
        city: 'Hà Nội',
        ticketPrice: 90000,
        seats: generateSeats(5, 8), // 5 hàng x 8 ghế = 40
        seatsAvailable: 40,
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/CGV_logo.png',
      },
      {
        name: 'Lotte Cinema Landmark',
        city: 'Hà Nội',
        ticketPrice: 85000,
        seats: generateSeats(5, 7), // 35 ghế
        seatsAvailable: 35,
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Lotte_Cinema_logo.png',
      },
      {
        name: 'BHD Star Bitexco',
        city: 'TP. Hồ Chí Minh',
        ticketPrice: 80000,
        seats: generateSeats(4, 9), // 36 ghế
        seatsAvailable: 36,
        image: 'https://www.bhdstar.vn/wp-content/uploads/2019/12/logo-bhd.png',
      },
      {
        name: 'Galaxy Nguyễn Du',
        city: 'TP. Hồ Chí Minh',
        ticketPrice: 75000,
        seats: generateSeats(5, 6), // 30 ghế
        seatsAvailable: 30,
        image: 'https://galaxycine.vn/media/2023/9/7/logo-galaxy-1_1694065888729.png',
      },
    ]);

    console.log('✅ Seed cinemas thành công!');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Lỗi khi seed cinemas:', err);
    mongoose.connection.close();
  }
}

seedCinemas();
