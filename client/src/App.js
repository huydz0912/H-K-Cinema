// @ts-nocheck
import React, { Component } from 'react';
import { ThemeProvider } from '@material-ui/core/styles';

// Redux
import { Provider } from 'react-redux';
import store from './store';
import { loadUser } from './store/actions';

import theme from './theme';
import { Alert } from './components';
import { pageCursors } from './utils';
import Routes from './Routes';

import './assets/scss/index.scss';
import 'typeface-montserrat';
import { CssBaseline } from '@material-ui/core';

class App extends Component {
  componentDidMount() {
    /**
     * ✅ 1. Xử lý token trả về từ Google/Facebook callback
     * URL ví dụ: http://localhost:3000/login?token=eyJhbGciOiJIUzI1NiIs...
     */
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      console.log('✅ Token từ callback:', token);

      // Lưu token vào localStorage
      localStorage.setItem('token', token);

      // Xóa query ?token=... khỏi URL
      window.history.replaceState({}, document.title, '/');

      // Reload app để Redux nhận biết user
      window.location.reload();
      return;
    }

    /**
     * ✅ 2. Nếu có token sẵn (đăng nhập rồi) → load user
     */
    store.dispatch(loadUser());

    /**
     * ✅ 3. Hiệu ứng di chuột (cursor animation)
     */
    pageCursors();
  }

  render() {
    return (
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Alert />
          <Routes />
          {/* Hiệu ứng con trỏ */}
          <div className="cursor" id="cursor" />
          <div className="cursor2" id="cursor2" />
          <div className="cursor3" id="cursor3" />
        </ThemeProvider>
      </Provider>
    );
  }
}

export default App;
