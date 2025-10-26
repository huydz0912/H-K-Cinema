import React from 'react';
import classNames from 'classnames';
import { makeStyles } from '@material-ui/core';
import { Typography } from '@material-ui/core';
import { Paper } from '../../../../components';
import { EventSeat, AttachMoney } from '@material-ui/icons';

// 👉 Đổi thành đúng cú pháp JSS
const useStyles = makeStyles(theme => ({
  root: {
    maxWidth: '100%',
    paddingBottom: theme.spacing(2),
    cursor: 'pointer'
  },
  imageWrapper: {
    height: '200px',
    margin: '0 auto',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover', // ✅ sửa lỗi chính tả
    borderRadius: '6px'
  },
  details: { padding: theme.spacing(3) },
  name: {
    fontSize: '18px',
    lineHeight: '21px',
    marginTop: theme.spacing(2),
    textTransform: 'capitalize'
  },
  city: {
    lineHeight: '16px',
    height: theme.spacing(4),
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(2),
    textTransform: 'capitalize' // ✅ Viết hoa chữ cái đầu mỗi từ
  },
  stats: {
    display: 'flex',
    alignItems: 'center',
    paddingTop: theme.spacing(1),
    paddingLeft: theme.spacing(3)
  },
  eventIcon: {
    color: theme.palette.text.secondary
  },
  eventText: {
    marginLeft: theme.spacing(1),
    color: theme.palette.text.secondary
  }
}));

function CinemaCard(props) {
  const classes = useStyles(props);
  const { className, cinema } = props;

  // ✅ Auto thêm domain backend nếu image là đường dẫn tương đối
  const cinemaImage =
    cinema && cinema.image
      ? cinema.image.startsWith('http')
        ? cinema.image
        : `http://localhost:5001${cinema.image}` // local backend port 5001
      : 'https://source.unsplash.com/featured/?cinema'; // fallback

  const rootClassName = classNames(classes.root, className);

  return (
    <Paper className={rootClassName}>
      <div className={classes.imageWrapper}>
        <img
          alt={cinema.name || 'cinema'}
          className={classes.image}
          src={cinemaImage}
        />
      </div>

      <div className={classes.details}>
        <Typography className={classes.name} variant="h4">
          {cinema.name}
        </Typography>
        <Typography className={classes.city} variant="body1">
          {cinema.city}
        </Typography>
      </div>

      <div className={classes.stats}>
        <AttachMoney className={classes.eventIcon} />
        <Typography className={classes.eventText} variant="body2">
          {cinema.ticketPrice} <span>VND;</span> per movie
        </Typography>
      </div>

      <div className={classes.stats}>
        <EventSeat className={classes.eventIcon} />
        <Typography className={classes.eventText} variant="body2">
          {cinema.seatsAvailable} seats available
        </Typography>
      </div>
    </Paper>
  );
}

export default CinemaCard;
