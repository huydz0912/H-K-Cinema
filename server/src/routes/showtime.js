const express = require('express');
const auth = require('../middlewares/auth');
const Showtime = require('../models/showtime');
const Cinema = require('../models/cinema'); // 👈 thêm để lấy giá vé nếu cần

const router = new express.Router();

/**
 * ➕ Create a showtime
 */
router.post('/showtimes', auth.enhance, async (req, res) => {
  try {
    // Lấy dữ liệu từ body
    const { startAt, startDate, endDate, movieId, cinemaId, ticketPrice } = req.body;

    // Nếu ticketPrice không có => gán theo rạp
    let finalPrice = ticketPrice;
    if (!finalPrice) {
      const cinema = await Cinema.findById(cinemaId);
      finalPrice = cinema ? cinema.ticketPrice : 0;
    }

    // Tạo showtime mới
    const showtime = new Showtime({
      startAt,
      startDate,
      endDate,
      movieId,
      cinemaId,
      ticketPrice: finalPrice,
    });

    await showtime.save();

    // Populate movie + cinema để trả về chi tiết
    await showtime.populate([
      { path: 'movieId', select: 'title' },
      { path: 'cinemaId', select: 'name' },
    ]);

    res.status(201).send(showtime);
  } catch (e) {
    console.error('❌ Error creating showtime:', e);
    res.status(400).send({ message: e.message });
  }
});

/**
 * 📋 Get all showtimes
 */
router.get('/showtimes', async (req, res) => {
  try {
    const showtimes = await Showtime.find({})
      .populate([
        { path: 'movieId', select: 'title' },
        { path: 'cinemaId', select: 'name' },
      ])
      .sort({ startDate: 1, startAt: 1 });
    res.send(showtimes);
  } catch (e) {
    console.error('❌ Error fetching showtimes:', e);
    res.status(400).send({ message: e.message });
  }
});

/**
 * 🔍 Get showtime by ID
 */
router.get('/showtimes/:id', async (req, res) => {
  try {
    const showtime = await Showtime.findById(req.params.id).populate([
      { path: 'movieId', select: 'title' },
      { path: 'cinemaId', select: 'name' },
    ]);

    if (!showtime) return res.sendStatus(404);
    res.send(showtime);
  } catch (e) {
    console.error('❌ Error fetching showtime by id:', e);
    res.status(400).send({ message: e.message });
  }
});

/**
 * ✏️ Update showtime by ID
 */
router.patch('/showtimes/:id', auth.enhance, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['startAt', 'startDate', 'endDate', 'movieId', 'cinemaId', 'ticketPrice'];
  const isValidOperation = updates.every(update => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    const showtime = await Showtime.findById(req.params.id);
    if (!showtime) return res.sendStatus(404);

    updates.forEach(update => (showtime[update] = req.body[update]));
    await showtime.save();

    await showtime.populate([
      { path: 'movieId', select: 'title' },
      { path: 'cinemaId', select: 'name' },
    ]);

    res.send(showtime);
  } catch (e) {
    console.error('❌ Error updating showtime:', e);
    res.status(400).send({ message: e.message });
  }
});

/**
 * 🗑️ Delete showtime by ID
 */
router.delete('/showtimes/:id', auth.enhance, async (req, res) => {
  try {
    const showtime = await Showtime.findByIdAndDelete(req.params.id).populate([
      { path: 'movieId', select: 'title' },
      { path: 'cinemaId', select: 'name' },
    ]);

    if (!showtime) return res.sendStatus(404);
    res.send(showtime);
  } catch (e) {
    console.error('❌ Error deleting showtime:', e);
    res.sendStatus(400);
  }
});

module.exports = router;
