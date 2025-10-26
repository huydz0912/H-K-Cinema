import React, { Component } from 'react';
import { connect } from 'react-redux';
import { register } from '../../../store/actions';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  withStyles,
  IconButton,
  Button,
  TextField,
  Typography,
  Checkbox
} from '@material-ui/core';
import { ArrowBack as ArrowBackIcon } from '@material-ui/icons';
import FileUpload from '../../../components/FileUpload/FileUpload';

const styles = theme => ({
  root: {
    backgroundColor: '#0d0d0d',
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage:
      'url(https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1920&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'brightness(0.3) blur(3px)',
    zIndex: 0
  },
  scrollContainer: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: 500,
    height: '90vh', // Giới hạn chiều cao
    overflowY: 'auto',
    padding: theme.spacing(4),
    borderRadius: 12,
    backgroundColor: 'rgba(25, 25, 25, 0.9)',
    boxShadow: '0 0 25px rgba(0,0,0,0.6)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    scrollbarWidth: 'thin',
    scrollbarColor: '#555 transparent',
    animation: `$fadeIn 0.6s ease-in-out`
  },
  '@keyframes fadeIn': {
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' }
  },
  title: {
    color: '#fff',
    marginBottom: theme.spacing(1)
  },
  subtitle: {
    color: '#aaa',
    marginBottom: theme.spacing(3)
  },
  textField: {
    width: '100%',
    marginBottom: theme.spacing(2),
    '& input': {
      color: '#fff'
    }
  },
  policy: {
    display: 'flex',
    alignItems: 'center',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2)
  },
  policyText: {
    color: '#ccc'
  },
  policyUrl: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  registerButton: {
    marginTop: theme.spacing(2),
    width: '100%'
  },
  login: {
    marginTop: theme.spacing(2),
    color: '#bbb'
  },
  loginUrl: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  backButton: {
    position: 'absolute',
    top: theme.spacing(2),
    left: theme.spacing(2),
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.1)',
    '&:hover': {
      backgroundColor: 'rgba(255,255,255,0.2)'
    },
    zIndex: 3
  }
});

class Register extends Component {
  state = {
    values: {
      name: '',
      username: '',
      email: '',
      phone: '',
      password: '',
      image: null,
      policy: false
    }
  };

  componentDidUpdate(prevProps) {
    const { isAuthenticated, history } = this.props;
    if (prevProps.isAuthenticated !== isAuthenticated && isAuthenticated)
      history.push('/');
  }

  handleBack = () => {
    const { history } = this.props;
    history.goBack();
  };

  handleFieldChange = (field, value) => {
    this.setState({
      values: { ...this.state.values, [field]: value }
    });
  };

  handleRegister = e => {
    e.preventDefault();
    const newUser = this.state.values;
    this.props.register(newUser);
  };

  render() {
    const { classes } = this.props;
    const { values } = this.state;
    const isValid = values.policy;

    return (
      <div className={classes.root}>
        <div className={classes.background} />

        {/* Nút quay lại */}
        <IconButton className={classes.backButton} onClick={this.handleBack}>
          <ArrowBackIcon />
        </IconButton>

        {/* Form đăng ký */}
        <div className={classes.scrollContainer}>
          <form onSubmit={this.handleRegister} style={{ width: '100%' }}>
            <Typography className={classes.title} variant="h4">
              Create new account
            </Typography>
            <Typography className={classes.subtitle} variant="body1">
              Use your email to create new account... it's free.
            </Typography>

            <TextField
              className={classes.textField}
              label="Full name"
              variant="outlined"
              value={values.name}
              onChange={e => this.handleFieldChange('name', e.target.value)}
            />
            <TextField
              className={classes.textField}
              label="User name"
              variant="outlined"
              value={values.username}
              onChange={e => this.handleFieldChange('username', e.target.value)}
            />
            <TextField
              className={classes.textField}
              label="Email address"
              variant="outlined"
              value={values.email}
              onChange={e => this.handleFieldChange('email', e.target.value)}
            />
            <TextField
              className={classes.textField}
              label="Mobile Phone"
              variant="outlined"
              value={values.phone}
              onChange={e => this.handleFieldChange('phone', e.target.value)}
            />
            <TextField
              className={classes.textField}
              label="Password"
              type="password"
              variant="outlined"
              value={values.password}
              onChange={e => this.handleFieldChange('password', e.target.value)}
            />
            <FileUpload
              className={classes.upload}
              file={values.image}
              onUpload={event => {
                const file = event.target.files[0];
                this.handleFieldChange('image', file);
              }}
            />

            <div className={classes.policy}>
              <Checkbox
                checked={values.policy}
                color="primary"
                onChange={() =>
                  this.handleFieldChange('policy', !values.policy)
                }
              />
              <Typography className={classes.policyText} variant="body1">
                I have read the &nbsp;
                <Link className={classes.policyUrl} to="#">
                  Terms and Conditions
                </Link>
                .
              </Typography>
            </div>

            <Button
              className={classes.registerButton}
              color="primary"
              variant="contained"
              type="submit"
              disabled={!isValid}>
              Register now
            </Button>

            <Typography className={classes.login} variant="body1">
              Have an account?{' '}
              <Link className={classes.loginUrl} to="/login">
                Login
              </Link>
            </Typography>
          </form>
        </div>
      </div>
    );
  }
}

Register.propTypes = {
  classes: PropTypes.object.isRequired,
  history: PropTypes.object.isRequired,
  register: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
  isAuthenticated: state.authState.isAuthenticated
});

export default withStyles(styles)(
  connect(mapStateToProps, { register })(Register)
);
