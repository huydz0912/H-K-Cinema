// client/src/store/actions/cinemas.js
import { GET_CINEMAS, GET_CINEMA } from '../types';
import { setAlert } from './alert';

const API_BASE = 'http://localhost:5001'; // ⚡ backend port

// Upload cinema image
export const uploadCinemaImage = (id, image) => async dispatch => {
  try {
    const data = new FormData();
    data.append('file', image);
    const url = `${API_BASE}/cinemas/photo/${id}`;
    const response = await fetch(url, { method: 'POST', body: data });
    const responseData = await response.json().catch(() => ({}));

    if (response.ok) {
      dispatch(setAlert('Image Uploaded', 'success', 5000));
    } else {
      dispatch(
        setAlert(responseData.error?.message || 'Upload failed', 'error', 5000)
      );
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
};

// Get all cinemas
export const getCinemas = () => async dispatch => {
  try {
    const url = `${API_BASE}/cinemas`;
    const response = await fetch(url);
    const cinemas = await response.json().catch(() => []);
    if (response.ok) {
      dispatch({ type: GET_CINEMAS, payload: cinemas });
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
};

// Get single cinema
export const getCinema = id => async dispatch => {
  try {
    const url = `${API_BASE}/cinemas/${id}`;
    const response = await fetch(url);
    const cinema = await response.json().catch(() => null);
    if (response.ok) {
      dispatch({ type: GET_CINEMA, payload: cinema });
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
};

// Create new cinema
export const createCinemas = (image, newCinema) => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const url = `${API_BASE}/cinemas`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newCinema)
    });
    const cinema = await response.json().catch(() => null);
    if (response.ok) {
      dispatch(setAlert('Cinema Created', 'success', 5000));
      if (image && cinema?._id) dispatch(uploadCinemaImage(cinema._id, image));
      dispatch(getCinemas());
      return { status: 'success', message: 'Cinema Created' };
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
  return { status: 'error', message: 'Cinema has not been saved, try again.' };
};

// Update cinema
export const updateCinemas = (image, cinema, id) => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const url = `${API_BASE}/cinemas/${id}`;
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cinema)
    });
    if (response.ok) {
      dispatch(setAlert('Cinema Updated', 'success', 5000));
      if (image) dispatch(uploadCinemaImage(id, image));
      return { status: 'success', message: 'Cinema Updated' };
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
  return {
    status: 'error',
    message: 'Cinema has not been updated, try again.'
  };
};

// Remove cinema
export const removeCinemas = id => async dispatch => {
  try {
    const token = localStorage.getItem('jwtToken');
    const url = `${API_BASE}/cinemas/${id}`;
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    if (response.ok) {
      dispatch(setAlert('Cinema Deleted', 'success', 5000));
      return { status: 'success', message: 'Cinema Removed' };
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
  return {
    status: 'error',
    message: 'Cinema has not been deleted, try again.'
  };
};

// Get cinemas for user modeling
export const getCinemasUserModeling = username => async dispatch => {
  try {
    const url = `${API_BASE}/cinemas/usermodeling/${username}`;
    const response = await fetch(url);
    const cinemas = await response.json().catch(() => []);
    if (response.ok) {
      dispatch({ type: GET_CINEMAS, payload: cinemas });
    }
  } catch (error) {
    dispatch(setAlert(error.message, 'error', 5000));
  }
};
