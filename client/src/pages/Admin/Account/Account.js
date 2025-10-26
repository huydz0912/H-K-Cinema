import React, { Component } from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core';
import { Button, TextField } from '@material-ui/core';
import {
  Portlet,
  PortletHeader,
  PortletLabel,
  PortletContent,
  PortletFooter
} from '../../../components';

const styles = theme => ({
  root: {
    padding: theme.spacing(4)
  },
  field: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(2)
  },
  textField: {
    width: '48%'
  },
  portletFooter: {
    textAlign: 'right'
  }
});

class Account extends Component {
  state = {
    name: '',
    email: '',
    phone: '',
    username: '',
    password: ''
  };

  componentDidMount() {
    const { name, email, phone, username } = this.props.user || {};
    this.setState({ name, email, phone, username });
  }

  handleFieldChange = (field, value) => {
    this.setState({ [field]: value });
  };

  // ✅ Gửi PATCH request cập nhật thông tin
  onUpdateUser = async () => {
    try {
      const { name, email, phone, username, password } = this.state;
      const token = localStorage.getItem('jwtToken');

      // ✅ Loại bỏ các field rỗng để tránh lỗi 400
      const body = {};
      if (name) body.name = name;
      if (email) body.email = email;
      if (phone) body.phone = phone;
      if (username) body.username = username;
      if (password) body.password = password;

      const res = await fetch('http://localhost:5001/users/me', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (res.ok) {
        alert('✅ Cập nhật thông tin thành công!');
        this.props.onUserUpdate && this.props.onUserUpdate(data.user);
      } else {
        alert(`❌ Cập nhật thất bại: ${data.error || 'Lỗi không xác định'}`);
      }
    } catch (error) {
      console.error('❌ Lỗi khi cập nhật thông tin người dùng:', error);
      alert('❌ Đã xảy ra lỗi khi gửi yêu cầu cập nhật!');
    }
  };

  render() {
    const { classes, className } = this.props;
    const { name, email, phone, username, password } = this.state;
    const rootClassName = classNames(classes.root, className);

    return (
      <Portlet className={rootClassName}>
        <PortletHeader>
          <PortletLabel
            subtitle="The information can be edited"
            title="Profile Information"
          />
        </PortletHeader>

        <PortletContent noPadding>
          <form autoComplete="off" noValidate>
            <div className={classes.field}>
              <TextField
                className={classes.textField}
                label="Full Name"
                margin="dense"
                required
                value={name}
                variant="outlined"
                onChange={e => this.handleFieldChange('name', e.target.value)}
              />
              <TextField
                className={classes.textField}
                label="Email Address"
                margin="dense"
                required
                value={email}
                variant="outlined"
                onChange={e => this.handleFieldChange('email', e.target.value)}
              />
            </div>

            <div className={classes.field}>
              <TextField
                className={classes.textField}
                label="Username"
                margin="dense"
                required
                value={username}
                variant="outlined"
                onChange={e =>
                  this.handleFieldChange('username', e.target.value)
                }
              />
              <TextField
                className={classes.textField}
                label="Phone Number"
                margin="dense"
                value={phone}
                variant="outlined"
                onChange={e => this.handleFieldChange('phone', e.target.value)}
              />
            </div>

            <div className={classes.field}>
              <TextField
                className={classes.textField}
                label="New Password"
                margin="dense"
                type="password"
                value={password}
                variant="outlined"
                onChange={e =>
                  this.handleFieldChange('password', e.target.value)
                }
              />
            </div>
          </form>
        </PortletContent>

        <PortletFooter className={classes.portletFooter}>
          <Button
            color="primary"
            variant="contained"
            onClick={this.onUpdateUser}>
            Save Details
          </Button>
        </PortletFooter>
      </Portlet>
    );
  }
}

Account.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  user: PropTypes.object,
  onUserUpdate: PropTypes.func
};

export default withStyles(styles)(Account);
