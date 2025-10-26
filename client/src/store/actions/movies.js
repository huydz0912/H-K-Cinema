import { GET_MOVIES, SELECT_MOVIE, GET_SUGGESTIONS } from '../types';
import { setAlert } from './alert';

/* ==========================================================
   🖼️ UPLOAD MOVIE IMAGE
========================================================== */
export const uploadMovieImage = (id, image) => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const data = new FormData();
    data.append('file', image);

    const response = await fetch(`/movies/photo/${id}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}` // ✅ Cần có token vì auth.enhance
      },
      body: data
    });

    const resData = await response.json();
    if (response.ok) {
      dispatch(setAlert('✅ Image uploaded successfully!', 'success', 4000));
    } else {
      dispatch(setAlert(resData.error || '❌ Upload failed!', 'error', 5000));
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   🎬 GET MOVIES
========================================================== */
export const getMovies = () => async dispatch => {
  try {
    const res = await fetch('/movies');
    const data = await res.json();
    if (res.ok) {
      dispatch({ type: GET_MOVIES, payload: data });
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   🎞️ GET SINGLE MOVIE BY ID (bổ sung để fix lỗi import)
========================================================== */
export const getMovie = id => async dispatch => {
  try {
    const response = await fetch(`/movies/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    const movie = await response.json();

    if (response.ok) {
      dispatch({ type: SELECT_MOVIE, payload: movie });
    } else {
      dispatch(
        setAlert(movie.error || '❌ Failed to fetch movie!', 'error', 4000)
      );
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   ➕ ADD MOVIE
========================================================== */
export const addMovie = (image, newMovie) => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const res = await fetch('/movies', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newMovie)
    });
    const movie = await res.json();

    if (res.ok) {
      dispatch(setAlert('🎉 Movie added successfully!', 'success', 4000));
      if (image) dispatch(uploadMovieImage(movie._id, image));
      dispatch(getMovies());
    } else {
      dispatch(
        setAlert(movie.error || '❌ Failed to add movie!', 'error', 5000)
      );
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   ✏️ UPDATE MOVIE
========================================================== */
export const updateMovie = (movieId, movie, image) => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const res = await fetch(`/movies/${movieId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(movie)
    });

    if (res.ok) {
      dispatch(setAlert('✅ Movie updated!', 'success', 4000));
      if (image) dispatch(uploadMovieImage(movieId, image));
      dispatch(getMovies());
    } else {
      const err = await res.json();
      dispatch(setAlert(err.error || '❌ Failed to update!', 'error', 5000));
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   🗑️ REMOVE MOVIE
========================================================== */
export const removeMovie = movieId => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const res = await fetch(`/movies/${movieId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.ok) {
      dispatch(getMovies());
      dispatch(setAlert('🗑️ Movie deleted successfully!', 'success', 4000));
    } else {
      const err = await res.json();
      dispatch(setAlert(err.error || '❌ Failed to delete!', 'error', 5000));
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};

/* ==========================================================
   📥 SELECT + SUGGESTIONS
========================================================== */
export const onSelectMovie = movie => ({
  type: SELECT_MOVIE,
  payload: movie
});

export const getMovieSuggestion = username => async dispatch => {
  try {
    const res = await fetch(`/movies/usermodeling/${username}`);
    const data = await res.json();
    if (res.ok) {
      dispatch({ type: GET_SUGGESTIONS, payload: data });
    }
  } catch (err) {
    dispatch(setAlert(err.message, 'error', 5000));
  }
};
