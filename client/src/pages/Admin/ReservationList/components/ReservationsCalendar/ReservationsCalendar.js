import React, { Component } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction'; // cần cho event click
import '@fullcalendar/core/main.css';
import '@fullcalendar/daygrid/main.css';
import '@fullcalendar/timegrid/main.css';

class ReservationsCalendar extends Component {
  // Hàm lấy attr từ object hoặc id
  onFindAttr = (item, list, attr) => {
    if (!item) return `Not ${attr} Found`;

    // Nếu backend đã populate -> lấy trực tiếp
    if (typeof item === 'object' && item[attr]) {
      return item[attr];
    }

    // Nếu chỉ có id string thì tìm trong list
    const found = list?.find(i => i._id === item);
    return found ? found[attr] : `Not ${attr} Found`;
  };

  render() {
    const { reservations = [], cinemas = [], movies = [] } = this.props;

    // ✅ Thêm check null để tránh lỗi map
    if (!Array.isArray(reservations)) return null;

    // Map reservations -> events cho FullCalendar
    const events = reservations
      .filter(r => r && r.date) // bỏ các reservation null hoặc không có date
      .map(reservation => {
        const movieTitle = this.onFindAttr(
          reservation.movieId,
          movies,
          'title'
        );
        const cinemaName = this.onFindAttr(
          reservation.cinemaId,
          cinemas,
          'name'
        );

        // ✅ Kiểm tra kỹ null để tránh crash khi movieId rỗng
        const movieId =
          typeof reservation.movieId === 'object'
            ? reservation.movieId?._id || ''
            : reservation.movieId || '';

        return {
          title: `🎬 ${movieTitle} | 🎦 ${cinemaName}`,
          start: reservation.date, // ngày chiếu
          url: movieId ? `/movie/${movieId}` : undefined
        };
      });

    return (
      <FullCalendar
        defaultView="dayGridMonth"
        header={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
        }}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        events={events}
      />
    );
  }
}

export default ReservationsCalendar;
