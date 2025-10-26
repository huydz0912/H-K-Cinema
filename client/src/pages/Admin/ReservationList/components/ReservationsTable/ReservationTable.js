import React, { Component } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@material-ui/core';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TablePagination
} from '@material-ui/core';

import { Portlet, PortletContent } from '../../../../../components';
import styles from './styles';

class ReservationsTable extends Component {
  state = {
    rowsPerPage: 10,
    page: 0
  };

  static propTypes = {
    className: PropTypes.string,
    classes: PropTypes.object.isRequired,
    reservations: PropTypes.array.isRequired
  };

  static defaultProps = {
    reservations: []
  };

  handleChangePage = (event, page) => {
    this.setState({ page });
  };

  handleChangeRowsPerPage = event => {
    this.setState({ rowsPerPage: event.target.value });
  };

  render() {
    const { classes, className, reservations } = this.props;
    const { rowsPerPage, page } = this.state;
    const rootClassName = classNames(classes.root, className);

    return (
      <Portlet className={rootClassName}>
        <PortletContent noPadding>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="left">User</TableCell>
                <TableCell align="left">Phone</TableCell>
                <TableCell align="left">Start At</TableCell>
                <TableCell align="left">Movie</TableCell>
                <TableCell align="left">Cinema</TableCell>
                <TableCell align="left">Ticket Price</TableCell>
                <TableCell align="left">Tickets</TableCell>
                <TableCell align="left">Total</TableCell>
                <TableCell align="left">Checkin</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {reservations
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map(reservation => (
                  <TableRow
                    className={classes.tableRow}
                    hover
                    key={reservation._id}>
                    <TableCell className={classes.tableCell}>
                      {reservation.username}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {reservation.phone}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {reservation.startAt}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {reservation.movieId?.title || 'Not title Found'}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {reservation.cinemaId?.name || 'Not name Found'}
                    </TableCell>

                    {/* 💰 Giá vé */}
                    <TableCell className={classes.tableCell}>
                      {reservation.ticketPrice
                        ? `${reservation.ticketPrice.toLocaleString(
                            'vi-VN'
                          )} VND`
                        : 'N/A'}
                    </TableCell>

                    {/* 🎟️ Số lượng vé (dựa vào seats hoặc selectedSeats) */}
                    <TableCell className={classes.tableCell}>
                      {Array.isArray(reservation.selectedSeats)
                        ? reservation.selectedSeats.length
                        : Array.isArray(reservation.seats)
                        ? reservation.seats.length
                        : 1}
                    </TableCell>

                    {/* 💵 Tổng tiền */}
                    <TableCell className={classes.tableCell}>
                      {reservation.total
                        ? `${reservation.total.toLocaleString('vi-VN')} VND`
                        : 'N/A'}
                    </TableCell>

                    <TableCell className={classes.tableCell}>
                      {reservation.checkin ? 'yes' : 'no'}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <TablePagination
            backIconButtonProps={{ 'aria-label': 'Previous Page' }}
            component="div"
            count={reservations.length}
            nextIconButtonProps={{ 'aria-label': 'Next Page' }}
            onChangePage={this.handleChangePage}
            onChangeRowsPerPage={this.handleChangeRowsPerPage}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </PortletContent>
      </Portlet>
    );
  }
}

export default withStyles(styles)(ReservationsTable);
