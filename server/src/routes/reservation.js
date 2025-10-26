const express = require('express');
const auth = require('../middlewares/auth');
const Reservation = require('../models/reservation');
const Showtime = require('../models/showtime');
const userModeling = require('../utils/userModeling');
const generateQR = require('../utils/generateQRCode');

const router = new express.Router();

/**
 * Create a reservation
 */
router.post('/reservations', auth.simple, async (req, res) => {
  try {
    const { date, startAt, seats, movieId, cinemaId, username, phone } = req.body;

    // Tìm suất chiếu
    const showtime = await Showtime.findOne({ movieId, cinemaId, startAt });
    if (!showtime) {
      return res.status(404).send({ error: 'Showtime not found' });
    }

    // Tính giá vé và tổng tiền
    const ticketPrice = showtime.ticketPrice;
    const total = seats.length * ticketPrice;

    const reservation = new Reservation({
      date,
      startAt,
      seats,
      ticketPrice,
      total,
      movieId,
      cinemaId,
      username,
      phone,
    });

    await reservation.save();

    // QR Code checkin
    const QRCode = await generateQR(`https://elcinema.herokuapp.com/#/checkin/${reservation._id}`);

    // Populate dữ liệu trước khi trả
    const populatedReservation = await Reservation.findById(reservation._id)
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');

    res.status(201).send({ reservation: populatedReservation, QRCode });
  } catch (e) {
    console.error('❌ Error creating reservation:', e);
    res.status(400).send(e);
  }
});

/**
 * Get all reservations
 */
router.get('/reservations', auth.simple, async (req, res) => {
  try {
    const reservations = await Reservation.find({})
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');
    res.send(reservations);
  } catch (e) {
    res.status(400).send(e);
  }
});

/**
 * Get reservation by id
 */
router.get('/reservations/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');
    if (!reservation) return res.sendStatus(404);
    res.send(reservation);
  } catch (e) {
    res.status(400).send(e);
  }
});

/**
 * Check-in reservation
 */
router.get('/reservations/checkin/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');
    if (!reservation) return res.sendStatus(404);

    reservation.checkin = true;
    await reservation.save();
    res.send(reservation);
  } catch (e) {
    res.status(400).send(e);
  }
});

/**
 * Update reservation
 */
router.patch('/reservations/:id', auth.enhance, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['date', 'startAt', 'seats', 'username', 'phone', 'checkin'];
  const isValidOperation = updates.every(update => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return res.sendStatus(404);

    updates.forEach(update => (reservation[update] = req.body[update]));

    // Nếu seats thay đổi thì cập nhật lại total
    if (updates.includes('seats')) {
      const showtime = await Showtime.findOne({
        movieId: reservation.movieId,
        cinemaId: reservation.cinemaId,
        startAt: reservation.startAt,
      });
      if (showtime) {
        reservation.ticketPrice = showtime.ticketPrice;
        reservation.total = reservation.seats.length * reservation.ticketPrice;
      }
    }

    await reservation.save();

    const populatedReservation = await Reservation.findById(reservation._id)
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');

    res.send(populatedReservation);
  } catch (e) {
    res.status(400).send(e);
  }
});

/**
 * Delete reservation
 */
router.delete('/reservations/:id', auth.enhance, async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id)
      .populate('movieId', 'title')
      .populate('cinemaId', 'name');
    if (!reservation) return res.sendStatus(404);
    res.send(reservation);
  } catch (e) {
    res.sendStatus(400);
  }
});

/**
 * User modeling get suggested seats
 */
router.get('/reservations/usermodeling/:username', async (req, res) => {
  const { username } = req.params;
  try {
    const suggestedSeats = await userModeling.reservationSeatsUserModeling(username);
    res.send(suggestedSeats);
  } catch (e) {
    res.status(400).send(e);
  }
});

module.exports = router;
