const mongoose = require('mongoose');

const { Schema } = mongoose;

const movieSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    image: {
      type: String,
      trim: true,
    },
    language: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    director: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    cast: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    releaseDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },

    // 🎬 NEW FIELD: Trailer URL (YouTube link)
    trailerUrl: {
      type: String,
      trim: true,
      validate(value) {
        if (value && !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(value)) {
          throw new Error('Trailer URL must be a valid YouTube link!');
        }
      },
    },
  },
  {
    timestamps: true, // optional, helps track createdAt & updatedAt
  }
);

const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;
