import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { makeStyles } from '@material-ui/styles';
import { Button, TextField, Typography } from '@material-ui/core';
import { Link } from 'react-router-dom';
import { login } from '../../../../store/actions';
import { history } from '../../../../utils';

const useStyles = makeStyles(theme => ({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    width: '100vw',
    backgroundColor: '#111' // nền tối đẹp
  },
  form: {
    width: '100%',
    maxWidth: 400,
    padding: theme.spacing(4),
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    boxShadow: '0 0 20px rgba(0,0,0,0.5)',
    textAlign: 'center'
  },
  title: {
    color: '#fff',
    marginBottom: theme.spacing(3)
  },
  fields: {
    marginBottom: theme.spacing(2)
  },
  textField: {
    width: '100%',
    marginBottom: theme.spacing(2)
  },
  loginButton: {
    width: '100%',
    marginTop: theme.spacing(1)
  },
  register: {
    marginTop: theme.spacing(2),
    color: '#bbb'
  },
  registerUrl: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    '&:hover': {
      color: theme.palette.primary.light
    }
  }
}));

function LoginForm(props) {
  const { isAuthenticated, user, redirect } = props;
  const classes = useStyles();
  const [values, setValues] = useState({ username: '', password: '' });

  // ✅ Chuyển hướng sau khi đăng nhập thành công
  useEffect(() => {
    if (isAuthenticated && redirect) {
      if (user && user.role === 'superadmin')
        return history.push('/admin/dashboard');
      return history.push('/');
    }
  }, [isAuthenticated, user, redirect]);

  const handleFieldChange = e =>
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });

  const handleSubmit = e => {
    e.preventDefault();
    props.login(values.username, values.password);
  };

  return (
    <div className={classes.container}>
      <form className={classes.form} onSubmit={handleSubmit}>
        <Typography className={classes.title} variant="h4">
          Đăng nhập
        </Typography>

        <div className={classes.fields}>
          <TextField
            className={classes.textField}
            label="Tên đăng nhập"
            name="username"
            onChange={handleFieldChange}
            type="text"
            value={values.username}
            variant="outlined"
            required
          />
          <TextField
            className={classes.textField}
            label="Mật khẩu"
            name="password"
            onChange={handleFieldChange}
            type="password"
            value={values.password}
            variant="outlined"
            required
          />
        </div>

        <Button
          className={classes.loginButton}
          color="primary"
          type="submit"
          size="large"
          variant="contained">
          Đăng nhập
        </Button>

        <Typography className={classes.register} variant="body1">
          Chưa có tài khoản?{' '}
          <Link className={classes.registerUrl} to="/register">
            Đăng ký ngay
          </Link>
        </Typography>
      </form>
    </div>
  );
}

const mapStateToProps = state => ({
  isAuthenticated: state.authState.isAuthenticated,
  user: state.authState.user
});

export default connect(mapStateToProps, { login })(LoginForm);
