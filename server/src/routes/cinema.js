const express = require('express');
const auth = require('../middlewares/auth');
const upload = require('../utils/multer');
const Cinema = require('../models/cinema');
const userModeling = require('../utils/userModeling');

const router = new express.Router();

/* ==========================================================
   🎬 CREATE CINEMA
========================================================== */
router.post('/cinemas', auth.enhance, async (req, res) => {
  try {
    const cinema = new Cinema(req.body);
    await cinema.save();
    res.status(201).send(cinema);
  } catch (e) {
    console.error('❌ Error creating cinema:', e);
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🖼️ UPLOAD CINEMA PHOTO
========================================================== */
router.post('/cinemas/photo/:id', upload('cinemas').single('file'), async (req, res) => {
  try {
    const { file } = req;
    const cinemaId = req.params.id;

    if (!file) {
      return res.status(400).send({ error: 'Please upload a file' });
    }

    const cinema = await Cinema.findById(cinemaId);
    if (!cinema) {
      return res.status(404).send({ error: 'Cinema not found!' });
    }

    // ✅ Lưu đường dẫn tương đối (để Express serve được)
    cinema.image = `/uploads/cinemas/${file.filename}`;
    await cinema.save();

    res.status(200).send({
      message: '✅ Upload cinema image successfully!',
      cinema,
    });
  } catch (e) {
    console.error('❌ Upload cinema image error:', e);
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🎟️ GET ALL CINEMAS
========================================================== */
router.get('/cinemas', async (req, res) => {
  try {
    const cinemas = await Cinema.find({});
    res.send(cinemas);
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   🔍 GET CINEMA BY ID
========================================================== */
router.get('/cinemas/:id', async (req, res) => {
  try {
    const cinema = await Cinema.findById(req.params.id);
    if (!cinema) return res.status(404).send({ error: 'Cinema not found!' });
    res.send(cinema);
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   ✏️ UPDATE CINEMA
========================================================== */
router.patch('/cinemas/:id', auth.enhance, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'ticketPrice', 'city', 'seats', 'seatsAvailable'];
  const isValidOperation = updates.every(update => allowedUpdates.includes(update));

  if (!isValidOperation) return res.status(400).send({ error: 'Invalid updates!' });

  try {
    const cinema = await Cinema.findById(req.params.id);
    if (!cinema) return res.status(404).send({ error: 'Cinema not found!' });

    updates.forEach(update => (cinema[update] = req.body[update]));
    await cinema.save();

    res.send({ message: '✅ Cinema updated!', cinema });
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🗑️ DELETE CINEMA
========================================================== */
router.delete('/cinemas/:id', auth.enhance, async (req, res) => {
  try {
    const cinema = await Cinema.findByIdAndDelete(req.params.id);
    if (!cinema) return res.status(404).send({ error: 'Cinema not found!' });
    res.send({ message: '🗑️ Cinema deleted successfully!', cinema });
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🎯 USER MODELING (RECOMMENDATIONS)
========================================================== */
router.get('/cinemas/usermodeling/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const cinemas = await Cinema.find({});
    const modeled = await userModeling.cinemaUserModeling(cinemas, username);
    res.send(modeled);
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

module.exports = router;
