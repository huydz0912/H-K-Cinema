import React, { Fragment } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Box } from '@material-ui/core';

const useStyles = makeStyles(theme => ({
  row: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%'
  },
  seat: {
    color: 'rgba(255,255,255,0.9)',
    borderRadius: 6,
    margin: theme.spacing(0.6),
    fontWeight: 600,
    width: 50, // 👈 cố định chiều rộng
    height: 50, // 👈 cố định chiều cao
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      background: 'rgb(120, 205, 4)',
      transform: 'scale(1.05)'
    }
  },
  seatInfoContainer: {
    width: '60%',
    margin: 'auto',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    textAlign: 'center',
    color: '#eee'
  },
  seatInfo: { display: 'flex', alignItems: 'center' },
  seatInfoLabel: {
    marginRight: theme.spacing(1),
    display: 'inline-block',
    width: 12,
    height: 12,
    borderRadius: 2
  },
  [theme.breakpoints.down('sm')]: {
    seat: {
      width: 36,
      height: 36,
      margin: theme.spacing(0.4),
      fontSize: '0.8rem'
    },
    seatInfoContainer: { width: '100%', flexWrap: 'wrap' }
  }
}));

// Hàm chuyển index -> chữ cái hàng (A, B, C,... AA,...)
const getRowLabel = index => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let label = '';
  let i = index;
  while (i >= 0) {
    label = alphabet[i % 26] + label;
    i = Math.floor(i / 26) - 1;
  }
  return label;
};

export default function BookingSeats(props) {
  const classes = useStyles(props);
  const { seats, onSelectSeat } = props;

  return (
    <Fragment>
      <Box
        width={1}
        pt={10}
        display="flex"
        flexDirection="column"
        alignItems="center">
        {seats.length > 0 &&
          seats.map((seatRows, rowIndex) => (
            <div key={rowIndex} className={classes.row}>
              {seatRows.map((seat, colIndex) => {
                const seatLabel = `${getRowLabel(rowIndex)}${colIndex + 1}`;
                return (
                  <Box
                    key={`seat-${rowIndex}-${colIndex}`}
                    onClick={
                      seat === 1
                        ? undefined
                        : () => onSelectSeat(rowIndex, colIndex)
                    }
                    className={classes.seat}
                    style={{
                      cursor: seat === 1 ? 'not-allowed' : 'pointer',
                      backgroundColor:
                        seat === 1
                          ? 'rgb(65, 66, 70)' // Reserved (xám)
                          : seat === 2
                          ? 'rgb(120, 205, 4)' // Selected (xanh lá)
                          : seat === 3
                          ? 'rgb(14, 151, 218)' // Recommended (xanh dương)
                          : 'rgb(96, 93, 169)' // Available (tím)
                    }}>
                    {seatLabel}
                  </Box>
                );
              })}
            </div>
          ))}
      </Box>

      {/* Legend */}
      <Box width={1} mt={8}>
        <div className={classes.seatInfoContainer}>
          <div className={classes.seatInfo}>
            <div
              className={classes.seatInfoLabel}
              style={{ background: 'rgb(96, 93, 169)' }}></div>
            Seat Available
          </div>
          <div className={classes.seatInfo}>
            <div
              className={classes.seatInfoLabel}
              style={{ background: 'rgb(65, 66, 70)' }}></div>
            Reserved Seat
          </div>
          <div className={classes.seatInfo}>
            <div
              className={classes.seatInfoLabel}
              style={{ background: 'rgb(120, 205, 4)' }}></div>
            Selected Seat
          </div>
          <div className={classes.seatInfo}>
            <div
              className={classes.seatInfoLabel}
              style={{ background: 'rgb(14, 151, 218)' }}></div>
            Recommended Seat
          </div>
        </div>
      </Box>
    </Fragment>
  );
}
