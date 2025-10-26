const express = require('express');
const path = require('path');
const multer = require('multer');
const jwt = require('jsonwebtoken');

/* ==========================================================
   🔑 Load biến môi trường
========================================================== */
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config({ path: path.join(__dirname, '../.env') });
  console.log('✅ ENV loaded');
}

// Kết nối MongoDB
require('./db/mongoose');

// Import các route API
const userRouter = require('./routes/users');
const movieRouter = require('./routes/movies');
const cinemaRouter = require('./routes/cinema');
const showtimeRouter = require('./routes/showtime');
const reservationRouter = require('./routes/reservation');
const invitationsRouter = require('./routes/invitations');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

const port = process.env.PORT || 5001;

/* ==========================================================
   🌐 CORS middleware
========================================================== */
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );
  next();
});

/* ==========================================================
   🖼️ Serve ảnh upload công khai
========================================================== */
const uploadsPath = path.join(__dirname, '..', 'uploads');
app.use('/uploads', express.static(uploadsPath));
console.log('📂 Serving uploads from:', uploadsPath);

/* ==========================================================
   📦 Serve React build (khi deploy)
========================================================== */
app.use(express.static(path.join(__dirname, '../../client/build')));

/* ==========================================================
   🛠️ Mount routes (API)
========================================================== */
app.use(userRouter);
app.use(movieRouter);
app.use(cinemaRouter);
app.use(showtimeRouter);
app.use(reservationRouter);
app.use(invitationsRouter);

/* ==========================================================
   ⚠️ Middleware bắt lỗi upload
========================================================== */
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Upload lỗi: ${err.message}` });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

/* ==========================================================
   ⚡ React Router fallback (SPA)
========================================================== */
app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../client/build/index.html'));
});

/* ==========================================================
   🚀 Start server
========================================================== */
app.listen(port, () => console.log(`🚀 Server đang chạy tại: http://localhost:${port}`));
