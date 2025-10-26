// src/views/User/Booking/BookingPage.js
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { withStyles, Grid, Container } from '@material-ui/core';
import {
  getMovie,
  getCinema,
  getCinemas,
  getShowtimes,
  getReservations,
  getSuggestedReservationSeats,
  setSelectedSeats,
  setSelectedCinema,
  setSelectedDate,
  setSelectedTime,
  setInvitation,
  toggleLoginPopup,
  showInvitationForm,
  resetCheckout,
  setAlert,
  addReservation,
  setSuggestedSeats,
  setQRCode
} from '../../../store/actions';
import { ResponsiveDialog } from '../../../components';
import LoginForm from '../Login/components/LoginForm';
import styles from './styles';
import MovieInfo from './components/MovieInfo/MovieInfo';
import BookingForm from './components/BookingForm/BookingForm';
import BookingSeats from './components/BookingSeats/BookingSeats';
import BookingCheckout from './components/BookingCheckout/BookingCheckout';
import BookingInvitation from './components/BookingInvitation/BookingInvitation';

import jsPDF from 'jspdf';

class BookingPage extends Component {
  didSetSuggestion = false;

  componentDidMount() {
    const {
      match,
      getMovie,
      getCinemas,
      getShowtimes,
      getReservations,
      getSuggestedReservationSeats,
      user
    } = this.props;

    getMovie(match.params.id);

    // 🔥 Luôn load tất cả rạp, không gọi usermodeling nữa
    getCinemas();

    getShowtimes();
    getReservations();

    if (user) {
      getSuggestedReservationSeats(user.username);
    }
  }

  componentDidUpdate(prevProps) {
    const { selectedCinema, selectedDate, getCinema } = this.props;
    if (
      selectedCinema &&
      (prevProps.selectedCinema !== selectedCinema ||
        prevProps.selectedDate !== selectedDate)
    ) {
      getCinema(selectedCinema);
    }
  }

  // PDF Ticket
  jsPdfGenerator = () => {
    const { movie, cinema, selectedDate, selectedTime, QRCode } = this.props;
    if (!movie || !cinema) return;

    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(movie.title || 'Movie', 20, 20);
    doc.setFontSize(16);
    doc.text(cinema.name || 'Cinema', 20, 30);
    if (selectedDate || selectedTime) {
      doc.text(
        `Date: ${
          selectedDate ? new Date(selectedDate).toLocaleDateString() : '--'
        } - Time: ${selectedTime || '--'}`,
        20,
        40
      );
    }
    if (QRCode) doc.addImage(QRCode, 'JPEG', 15, 50, 160, 160);
    doc.save(`${movie.title || 'ticket'}-${cinema.name || ''}.pdf`);
  };

  // Email Invitations
  sendInvitations = async () => {
    const invitations = this.createInvitations();
    if (!invitations.length) return;

    try {
      const token = localStorage.getItem('jwtToken');
      const response = await fetch('/invitations', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(invitations)
      });
      if (response.ok) {
        this.props.resetCheckout();
        this.props.setAlert('Invitations sent successfully!', 'success', 5000);
        return { status: 'success' };
      }
      const err = await response.json().catch(() => ({}));
      this.props.setAlert(
        err?.message || 'Send invitations failed',
        'error',
        5000
      );
      return { status: 'error' };
    } catch (error) {
      this.props.setAlert(error.message, 'error', 5000);
      return { status: 'error' };
    }
  };

  createInvitations = () => {
    const {
      user,
      movie,
      cinema,
      selectedDate,
      selectedTime,
      invitations
    } = this.props;
    if (!user || !movie || !cinema) return [];
    if (!invitations) return [];

    return Object.keys(invitations)
      .map(key => ({
        to: invitations[key],
        host: user.name,
        movie: movie.title,
        time: selectedTime,
        date: selectedDate ? new Date(selectedDate).toDateString() : '',
        cinema: cinema.name,
        image: movie.image,
        seat: key
      }))
      .filter(inv => inv.to);
  };

  onSelectSeat = (row, seat) => {
    const { cinema, setSelectedSeats } = this.props;
    if (!cinema || !cinema.seats) return;
    const seats = [...cinema.seats];
    if (!seats[row] || typeof seats[row][seat] === 'undefined') return;

    if (seats[row][seat] === 1) return; // đã đặt
    const newVal = seats[row][seat] === 2 ? 0 : 2;
    seats[row][seat] = newVal;
    setSelectedSeats([row, seat]);
  };

  async checkout() {
    const {
      movie,
      cinema,
      selectedSeats,
      selectedDate,
      selectedTime,
      getReservations,
      isAuth,
      user,
      addReservation,
      toggleLoginPopup,
      showInvitationForm,
      setQRCode
    } = this.props;

    if (!movie || !cinema) return;
    if (!selectedSeats || selectedSeats.length === 0) return;
    if (!isAuth) return toggleLoginPopup();

    const response = await addReservation({
      date: selectedDate,
      startAt: selectedTime,
      seats: this.bookSeats(),
      movieId: movie._id,
      cinemaId: cinema._id,
      username: user?.username,
      phone: user?.phone
    });

    if (response?.status === 'success') {
      const { data } = response;
      if (data?.QRCode) setQRCode(data.QRCode);
      getReservations();
      showInvitationForm();
    }
  }

  bookSeats() {
    const { cinema, selectedSeats } = this.props;
    if (!cinema || !cinema.seats || !selectedSeats || !selectedSeats.length)
      return [];
    const seats = [...cinema.seats];

    return seats
      .map(row =>
        row.map((seat, i) => (seat === 2 ? i : -1)).filter(i => i !== -1)
      )
      .map((rowSeats, rIdx) =>
        rowSeats.length ? rowSeats.map(cIdx => [rIdx, cIdx]) : -1
      )
      .filter(x => x !== -1)
      .reduce((a, b) => a.concat(b), []);
  }

  onFilterCinema() {
    const { cinemas, showtimes, selectedCinema, selectedTime } = this.props;
    const initialReturn = { uniqueCinemas: [], uniqueTimes: [] };
    if (!showtimes || !cinemas) return initialReturn;

    const idOf = v => (v && v._id) || v;

    const normalized = showtimes.map(st => ({
      ...st,
      cinemaId: idOf(st.cinemaId),
      movieId: idOf(st.movieId)
    }));

    const uniqueCinemasId = normalized
      .filter(st => (selectedTime ? st.startAt === selectedTime : true))
      .map(st => st.cinemaId)
      .filter((v, i, self) => v && self.indexOf(v) === i);

    const uniqueCinemas = cinemas.filter(c => uniqueCinemasId.includes(c._id));

    const uniqueTimes = normalized
      .filter(st => (selectedCinema ? st.cinemaId === selectedCinema : true))
      .map(st => st.startAt)
      .filter((v, i, self) => v && self.indexOf(v) === i)
      .sort(
        (a, b) => new Date('1970/01/01 ' + a) - new Date('1970/01/01 ' + b)
      );

    return { uniqueCinemas, uniqueTimes };
  }

  onGetReservedSeats = () => {
    const { reservations, cinema, selectedDate, selectedTime } = this.props;
    if (!cinema || !cinema.seats) return [];
    if (!selectedDate || !selectedTime) return cinema.seats;

    const newSeats = cinema.seats.map(row => [...row]);
    const filteredReservations = (reservations || []).filter(
      r =>
        r &&
        r.date &&
        new Date(r.date).toLocaleDateString() ===
          new Date(selectedDate).toLocaleDateString() &&
        r.startAt === selectedTime
    );
    if (filteredReservations.length) {
      const reservedSeats = filteredReservations
        .map(r => r.seats || [])
        .reduce((a, b) => a.concat(b), []);
      reservedSeats.forEach(([row, seat]) => {
        if (newSeats[row] && typeof newSeats[row][seat] !== 'undefined') {
          newSeats[row][seat] = 1;
        }
      });
    }
    return newSeats;
  };

  render() {
    const {
      classes,
      user,
      movie,
      cinema,
      showtimes,
      selectedSeats,
      selectedCinema,
      selectedDate,
      selectedTime,
      showLoginPopup,
      toggleLoginPopup,
      showInvitation,
      invitations,
      setInvitation,
      resetCheckout
    } = this.props;

    const { uniqueCinemas, uniqueTimes } = this.onFilterCinema();
    const seats = this.onGetReservedSeats();

    const idOf = v => (v && v._id) || v;
    const normalizedSt = showtimes.map(st => ({
      ...st,
      cinemaId: idOf(st.cinemaId),
      movieId: idOf(st.movieId)
    }));
    const selectedShowtime = normalizedSt.find(
      st => st.cinemaId === selectedCinema && st.startAt === selectedTime
    );

    return (
      <Container maxWidth="xl" className={classes.container}>
        <Grid container spacing={2} style={{ height: '100%' }}>
          <MovieInfo movie={movie || {}} />
          <Grid item lg={9} xs={12} md={12}>
            <BookingForm
              cinemas={uniqueCinemas}
              times={uniqueTimes}
              showtimes={normalizedSt}
              selectedCinema={selectedCinema}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onChangeCinema={e => this.props.setSelectedCinema(e.target.value)}
              onChangeDate={date => this.props.setSelectedDate(date)}
              onChangeTime={e => this.props.setSelectedTime(e.target.value)}
            />

            {showInvitation && !!(selectedSeats && selectedSeats.length) && (
              <BookingInvitation
                selectedSeats={selectedSeats}
                sendInvitations={this.sendInvitations}
                ignore={resetCheckout}
                invitations={invitations}
                onSetInvitation={setInvitation}
                onDownloadPDF={this.jsPdfGenerator}
              />
            )}

            {cinema && selectedCinema && selectedTime && !showInvitation && (
              <>
                <BookingSeats
                  seats={seats}
                  onSelectSeat={(r, c) => this.onSelectSeat(r, c)}
                />
                <BookingCheckout
                  user={user}
                  ticketPrice={
                    selectedShowtime ? selectedShowtime.ticketPrice : 0
                  }
                  seatsAvailable={cinema.seatsAvailable || 0}
                  selectedSeats={(selectedSeats && selectedSeats.length) || 0}
                  onBookSeats={() => this.checkout()}
                />
              </>
            )}
          </Grid>
        </Grid>

        <ResponsiveDialog
          id="Edit-cinema"
          open={!!showLoginPopup}
          handleClose={() => toggleLoginPopup()}
          maxWidth="sm">
          <LoginForm />
        </ResponsiveDialog>
      </Container>
    );
  }
}

BookingPage.propTypes = {
  classes: PropTypes.object.isRequired,
  history: PropTypes.object.isRequired
};

// Chuẩn hoá ID trong mapStateToProps để tránh lỗi _id
const mapStateToProps = (
  {
    authState,
    movieState,
    cinemaState,
    showtimeState,
    reservationState,
    checkoutState
  },
  ownProps
) => {
  const idOf = v => (v && v._id) || v;

  const normalizedShowtimes = (showtimeState.showtimes || []).map(st => ({
    ...st,
    movieId: idOf(st.movieId),
    cinemaId: idOf(st.cinemaId)
  }));

  return {
    isAuth: authState.isAuthenticated,
    user: authState.user,
    movie: movieState.selectedMovie,
    cinema: cinemaState.selectedCinema,
    cinemas: cinemaState.cinemas || [],
    showtimes: normalizedShowtimes.filter(
      st => st.movieId === ownProps.match.params.id
    ),
    reservations: reservationState.reservations || [],
    selectedSeats: checkoutState.selectedSeats || [],
    suggestedSeat: checkoutState.suggestedSeat,
    selectedCinema: checkoutState.selectedCinema || '',
    selectedDate: checkoutState.selectedDate || null,
    selectedTime: checkoutState.selectedTime || '',
    showLoginPopup: checkoutState.showLoginPopup,
    showInvitation: checkoutState.showInvitation,
    invitations: checkoutState.invitations || {},
    QRCode: checkoutState.QRCode,
    suggestedSeats: reservationState.suggestedSeats || []
  };
};

export default connect(mapStateToProps, {
  getMovie,
  getCinema,
  getCinemas,
  getShowtimes,
  getReservations,
  getSuggestedReservationSeats,
  addReservation,
  setSelectedSeats,
  setSuggestedSeats,
  setSelectedCinema,
  setSelectedDate,
  setSelectedTime,
  setInvitation,
  toggleLoginPopup,
  showInvitationForm,
  resetCheckout,
  setAlert,
  setQRCode
})(withStyles(styles)(BookingPage));
