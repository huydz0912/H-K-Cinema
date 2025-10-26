// seedShowtime.js
const mongoose = require('mongoose');
const Showtime = require('./src/models/showtime');
const Movie = require('./src/models/movie');
const Cinema = require('./src/models/cinema');
require('dotenv').config();

// Hàm tạo seats 2D (rows x cols)
function generateSeats(rows, cols) {
  return Array.from(
    { length: rows },
    () => Array.from({ length: cols }, () => 0) // 0 = trống
  );
}

async function seedShowtimes() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Kết nối MongoDB thành công');

    // Xoá dữ liệu cũ
    await Showtime.deleteMany({});
    console.log('🗑️ Đã xoá dữ liệu cũ trong showtimes');

    // Lấy danh sách phim
    const movies = await Movie.find({});
    if (!movies.length) {
      console.log('❌ Không có phim nào trong DB, hãy seed phim trước');
      return;
    }

    // Lấy danh sách rạp
    let cinemas = await Cinema.find({});
    if (!cinemas.length) {
      console.log('⚠️ Chưa có rạp nào, tạo rạp giả...');
      const newCinema = new Cinema({
        name: 'Cinema Test Hà Nội',
        city: 'Hà Nội',
        ticketPrice: 90000,
        seats: generateSeats(5, 10),
        seatsAvailable: 50,
        image: 'https://dummyimage.com/600x400/000/fff&text=Cinema+Test',
      });
      await newCinema.save();
      cinemas = [newCinema];
    }

    const showtimes = [];

    // Tạo suất chiếu cho từng phim ở từng rạp
    movies.forEach(movie => {
      cinemas.forEach(cinema => {
        showtimes.push({
          movieId: movie._id,
          cinemaId: cinema._id,
          startDate: new Date('2025-10-01'),
          endDate: new Date('2025-12-31'),
          startAt: '19:00',
          ticketPrice: cinema.ticketPrice || 90000,
        });

        showtimes.push({
          movieId: movie._id,
          cinemaId: cinema._id,
          startDate: new Date('2025-10-02'),
          endDate: new Date('2025-12-31'),
          startAt: '21:00',
          ticketPrice: (cinema.ticketPrice || 90000) + 20000,
        });
      });
    });

    await Showtime.insertMany(showtimes);
    console.log('✅ Seed showtimes thành công');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Lỗi khi seed showtimes:', err);
    mongoose.connection.close();
  }
}

seedShowtimes();
