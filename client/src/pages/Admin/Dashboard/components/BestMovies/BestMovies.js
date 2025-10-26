// client/src/pages/Admin/Dashboard/components/BestMovies/BestMovies.js
import React, { useState } from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { Bar } from 'react-chartjs-2';
import { makeStyles } from '@material-ui/styles';
import { options } from './chart'; // ✅ chỉ import options, bỏ normalizeChartData
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Divider,
  Button,
  Menu,
  MenuItem
} from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import ArrowRightIcon from '@material-ui/icons/ArrowRight';
import palette from '../../../../../theme/palette';

const useStyles = makeStyles(() => ({
  root: {},
  chartContainer: {
    width: '100%',
    minHeight: 420,
    position: 'relative',
    overflow: 'visible',
    paddingBottom: 20
  },
  actions: { justifyContent: 'flex-end' }
}));

// ✅ Lấy tiêu đề phim từ nhiều dạng dữ liệu khác nhau
const getMovieTitle = (item, allMovies) => {
  if (!item) return 'No Title';

  if (item.movie && item.movie.title) return item.movie.title.toUpperCase();
  if (item.movieId && typeof item.movieId === 'object' && item.movieId.title)
    return item.movieId.title.toUpperCase();

  const id =
    typeof item.movieId === 'string'
      ? item.movieId
      : item.movieId?._id || item.movie?._id || '';
  if (id) {
    const found = allMovies.find(m => String(m._id) === String(id));
    if (found && found.title) return found.title.toUpperCase();
  }
  return 'No Title';
};

const BestMovies = ({ className, bestMovies = [], onTopNChange }) => {
  const classes = useStyles();
  const history = useHistory();
  const movies = useSelector(state => state.movieState?.movies || []);

  // ✅ Dropdown chọn số lượng top phim
  const [anchorEl, setAnchorEl] = useState(null);
  const [topN, setTopN] = useState(5);

  const openMenu = e => setAnchorEl(e.currentTarget);
  const closeMenu = val => {
    setAnchorEl(null);
    if (val) {
      setTopN(val);
      if (onTopNChange) onTopNChange(val);
    }
  };

  // ✅ Chuẩn bị dữ liệu biểu đồ — hiển thị giá trị thật (vé bán ra)
  const labels = (bestMovies || []).map(item => getMovieTitle(item, movies));
  const values = (bestMovies || []).map(item => Number(item?.count || 0));

  const data = {
    labels: labels.length ? labels : ['No Title'],
    datasets: [
      {
        label: 'Tickets Sold (actual)',
        backgroundColor: palette.primary.main,
        borderWidth: 1,
        data: values.length ? values : [0]
      }
    ]
  };

  return (
    <Card className={classnames(classes.root, className)}>
      <CardHeader
        action={
          <>
            <Button size="small" variant="text" onClick={openMenu}>
              Best {topN} <ArrowDropDownIcon />
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => closeMenu(null)}>
              {[5, 10, 15].map(n => (
                <MenuItem key={n} onClick={() => closeMenu(n)}>
                  Top {n}
                </MenuItem>
              ))}
            </Menu>
          </>
        }
        title="Best Movies"
      />
      <Divider />
      <CardContent>
        <div className={classes.chartContainer}>
          <Bar options={options} data={data} />
        </div>
      </CardContent>
      <Divider />
      <CardActions className={classes.actions}>
        <Button
          color="primary"
          size="small"
          variant="text"
          onClick={() => {
            history.push('/admin/movies');
          }}>
          Overview <ArrowRightIcon />
        </Button>
      </CardActions>
    </Card>
  );
};

BestMovies.propTypes = {
  className: PropTypes.string,
  bestMovies: PropTypes.array,
  onTopNChange: PropTypes.func
};

export default BestMovies;
