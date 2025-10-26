import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles, IconButton } from '@material-ui/core';
import { ArrowBack as ArrowBackIcon } from '@material-ui/icons';
import LoginForm from './components/LoginForm';

const styles = theme => ({
  root: {
    backgroundColor: '#0d0d0d', // nền đen sang hơn
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  backButton: {
    position: 'absolute',
    top: theme.spacing(2),
    left: theme.spacing(2),
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.1)',
    '&:hover': {
      backgroundColor: 'rgba(255,255,255,0.2)'
    }
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage:
      'url(https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=1920&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'brightness(0.3) blur(3px)', // làm mờ nền cho sang
    zIndex: 0
  },
  content: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: 420,
    padding: theme.spacing(4),
    borderRadius: 12,
    backgroundColor: 'rgba(25, 25, 25, 0.9)',
    boxShadow: '0 0 25px rgba(0,0,0,0.6)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  }
});

class Login extends Component {
  handleBack = () => {
    const { history } = this.props;
    history.goBack();
  };

  render() {
    const { classes } = this.props;

    return (
      <div className={classes.root}>
        {/* Background */}
        <div className={classes.background} />

        {/* Nút quay lại */}
        <IconButton className={classes.backButton} onClick={this.handleBack}>
          <ArrowBackIcon />
        </IconButton>

        {/* Form đăng nhập nằm giữa màn hình */}
        <div className={classes.content}>
          <LoginForm redirect />
        </div>
      </div>
    );
  }
}

Login.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  history: PropTypes.object.isRequired
};

export default withStyles(styles)(Login);
