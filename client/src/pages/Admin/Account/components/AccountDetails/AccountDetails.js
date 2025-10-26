import React, { Component } from 'react';
import { withStyles, Grid, Typography } from '@material-ui/core';
import PropTypes from 'prop-types';
import AccountProfile from '../AccountProfile/AccountProfile';
import Account from '../../Account';
import styles from './styles';

class AccountDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: props.user || null,
      file: null,
      loading: !props.user
    };
  }

  componentDidMount() {
    // 🔹 Chỉ gọi API nếu user chưa có trong props
    if (!this.props.user) {
      this.fetchUser();
    }
  }

  async fetchUser() {
    try {
      const token = localStorage.getItem('jwtToken');
      if (!token) {
        this.setState({ loading: false });
        return;
      }

      const res = await fetch('http://localhost:5001/users/me', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        const user = await res.json();
        this.setState({ user, loading: false });
      } else {
        this.setState({ loading: false });
      }
    } catch (err) {
      console.error('❌ Lỗi khi tải user:', err);
      this.setState({ loading: false });
    }
  }

  // ✅ Upload avatar
  handleUpload = async event => {
    const file = event.target.files[0];
    const { user } = this.state;
    if (!file || !user) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`http://localhost:5001/users/photo/${user._id}`, {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        const updatedUser = data.user;
        this.setState({ user: updatedUser, file: null });
      } else {
        console.error('❌ Upload thất bại');
      }
    } catch (e) {
      console.error('❌ Upload error:', e);
    }
  };

  // ✅ Cập nhật thông tin user sau khi sửa
  handleUserUpdate = updatedUser => {
    if (updatedUser && updatedUser._id !== this.state.user?._id) {
      this.setState({ user: updatedUser });
    }
  };

  render() {
    const { classes } = this.props;
    const { user, file, loading } = this.state;

    if (loading) {
      return (
        <div className={classes.root}>
          <Typography variant="h5">Đang tải thông tin người dùng...</Typography>
        </div>
      );
    }

    if (!user) {
      return (
        <div className={classes.root}>
          <Typography variant="h5" color="error">
            Không tìm thấy thông tin người dùng. Vui lòng đăng nhập lại.
          </Typography>
        </div>
      );
    }

    return (
      <div className={classes.root}>
        <Grid container spacing={3}>
          <Grid item lg={4} md={6} xl={4} xs={12}>
            <AccountProfile
              user={user}
              file={file}
              onUpload={this.handleUpload}
            />
          </Grid>
          <Grid item lg={8} md={6} xl={8} xs={12}>
            <Account user={user} onUserUpdate={this.handleUserUpdate} />
          </Grid>
        </Grid>
      </div>
    );
  }
}

AccountDetails.propTypes = {
  classes: PropTypes.object.isRequired,
  user: PropTypes.object
};

export default withStyles(styles)(AccountDetails);
