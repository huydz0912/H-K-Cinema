import React, { Component } from 'react';
import { connect } from 'react-redux';
import { withStyles, Grid } from '@material-ui/core';
import {
  TotalUsers,
  TotalCinemas,
  TotalMovies,
  TotalReservations,
  BestMovies,
  UsersByDevice
} from './components';
import {
  getUsers,
  getCinemas,
  getMovies,
  getReservations
} from '../../../store/actions';

const styles = theme => ({
  root: {
    textAlign: 'center',
    padding: theme.spacing(4)
  }
});

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      topN: 5 // ✅ giá trị mặc định: top 5
    };
  }

  componentDidMount() {
    const { getUsers, getCinemas, getMovies, getReservations } = this.props;
    getUsers();
    getCinemas();
    getMovies();
    getReservations();
  }

  // ✅ Hàm tính số vé bán ra (tổng ghế)
  getBestMovies = (reservations, movies, total = 5) => {
    if (!reservations?.length || !movies?.length) return [];

    // Đếm tổng số vé (ghế) theo từng phim
    const movieTicketMap = new Map();
    for (const r of reservations) {
      const movieId = String(r.movieId?._id || r.movieId || '');
      if (!movieId) continue;

      // Mỗi reservation có thể có nhiều ghế
      const seatsCount = Array.isArray(r.seats) ? r.seats.length : 1;
      movieTicketMap.set(
        movieId,
        (movieTicketMap.get(movieId) || 0) + seatsCount
      );
    }

    // Chuyển sang mảng để sắp xếp theo tổng số vé bán ra
    const result = Array.from(movieTicketMap.entries()).map(
      ([movieId, count]) => ({
        movieId,
        count
      })
    );

    // Lấy top N phim có tổng vé cao nhất và gắn object movie để hiển thị tên
    return result
      .sort((a, b) => b.count - a.count)
      .slice(0, total)
      .map(res => ({
        movie: movies.find(m => String(m._id) === String(res.movieId)) || null,
        count: res.count
      }));
  };

  render() {
    const { classes, users, cinemas, movies, reservations } = this.props;
    const { topN } = this.state;

    const bestMovies = this.getBestMovies(reservations, movies, topN);

    return (
      <div className={classes.root}>
        <Grid container spacing={4}>
          {/* ✅ Tổng người dùng */}
          <Grid item lg={3} sm={6} xl={3} xs={12}>
            <TotalUsers users={users.length} />
          </Grid>

          {/* ✅ Tổng rạp */}
          <Grid item lg={3} sm={6} xl={3} xs={12}>
            <TotalCinemas cinemas={cinemas.length} />
          </Grid>

          {/* ✅ Tổng phim */}
          <Grid item lg={3} sm={6} xl={3} xs={12}>
            <TotalMovies movies={movies.length} />
          </Grid>

          {/* ✅ Tổng lượt đặt vé */}
          <Grid item lg={3} sm={6} xl={3} xs={12}>
            <TotalReservations reservations={reservations.length} />
          </Grid>

          {/* ✅ Biểu đồ Top N phim */}
          <Grid item lg={8} md={12} xl={9} xs={12}>
            <BestMovies
              bestMovies={bestMovies}
              onTopNChange={n => this.setState({ topN: n })} // Nhận giá trị từ dropdown
            />
          </Grid>

          {/* ✅ Biểu đồ thiết bị người dùng */}
          <Grid item lg={4} md={6} xl={3} xs={12}>
            <UsersByDevice />
          </Grid>
        </Grid>
      </div>
    );
  }
}

const mapStateToProps = ({
  userState,
  cinemaState,
  movieState,
  reservationState
}) => ({
  users: userState.users,
  cinemas: cinemaState.cinemas,
  movies: movieState.movies,
  reservations: reservationState.reservations
});

const mapDispatchToProps = {
  getUsers,
  getCinemas,
  getMovies,
  getReservations
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withStyles(styles)(Dashboard));
