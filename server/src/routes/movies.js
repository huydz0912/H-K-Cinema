const express = require('express');
const auth = require('../middlewares/auth');
const upload = require('../utils/multer');
const Movie = require('../models/movie');
const userModeling = require('../utils/userModeling');

const router = new express.Router();

/* ==========================================================
   🎬 CREATE MOVIE
========================================================== */
router.post('/movies', auth.enhance, async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).send(movie);
  } catch (e) {
    console.error('❌ Error creating movie:', e);
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🖼️ UPLOAD MOVIE POSTER
========================================================== */
router.post(
  '/movies/photo/:id',
  auth.enhance,
  upload('movies').single('file'),
  async (req, res) => {
    try {
      const { file } = req;
      const movieId = req.params.id;

      if (!file) {
        return res.status(400).send({ error: 'Please upload a file' });
      }

      const movie = await Movie.findById(movieId);
      if (!movie) {
        return res.status(404).send({ error: 'Movie not found!' });
      }

      // ✅ Lưu đường dẫn ảnh để frontend load
      movie.image = `/uploads/movies/${file.filename}`;
      await movie.save();

      res.status(200).send({
        message: '✅ Upload movie image successfully!',
        movie,
      });
    } catch (e) {
      console.error('❌ Upload movie image error:', e);
      res.status(400).send({ error: e.message });
    }
  }
);

/* ==========================================================
   📋 GET ALL MOVIES
========================================================== */
router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find({});
    res.send(movies);
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   🎞️ GET MOVIE BY ID
========================================================== */
router.get('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.sendStatus(404);
    res.send(movie);
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   ✏️ UPDATE MOVIE
========================================================== */
router.put('/movies/:id', auth.enhance, async (req, res) => {
  const updates = Object.keys(req.body);

  // ✅ Thêm "trailerUrl" vào danh sách cho phép
  const allowed = [
    'title',
    'image',
    'language',
    'genre',
    'director',
    'cast',
    'description',
    'duration',
    'releaseDate',
    'endDate',
    'trailerUrl', // 👈 thêm dòng này
  ];

  const valid = updates.every(u => allowed.includes(u));
  if (!valid) {
    console.log('🚫 Invalid updates:', updates);
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).send({ error: 'Movie not found!' });

    updates.forEach(u => (movie[u] = req.body[u]));
    await movie.save();

    res.send({ message: '✅ Movie updated!', movie });
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   ❌ DELETE MOVIE
========================================================== */
router.delete('/movies/:id', auth.enhance, async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).send({ error: 'Movie not found!' });
    res.send({ message: '🗑️ Movie deleted successfully!', movie });
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   🎯 USER MODELING SUGGESTIONS
========================================================== */
router.get('/movies/usermodeling/:username', async (req, res) => {
  try {
    const modeled = await userModeling.moviesUserModeling(req.params.username);
    res.send(modeled);
  } catch (e) {
    res.status(400).send(e);
  }
});

module.exports = router;
