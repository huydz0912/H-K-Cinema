const express = require('express');
const bcrypt = require('bcryptjs');
const upload = require('../utils/multer');
const User = require('../models/user');
const auth = require('../middlewares/auth');

const router = new express.Router();

/* ==========================================================
   🧍 CREATE USER (Register hoặc Admin thêm user mới)
========================================================== */
router.post('/users', async (req, res) => {
  try {
    const { name, email, username, password, phone, role } = req.body;

    // ✅ 1. Kiểm tra thông tin bắt buộc
    if (!name || !email || !username || !password || !phone) {
      return res.status(400).send({ error: 'Thiếu thông tin bắt buộc!' });
    }

    // ✅ 2. Kiểm tra định dạng email
    if (!email.includes('@')) {
      return res.status(400).send({ error: 'Email không hợp lệ!' });
    }

    // ✅ 3. Không cho phép tạo superadmin
    if (role && role.toLowerCase() === 'superadmin') {
      return res.status(400).send({ error: 'Không thể tạo superadmin!' });
    }

    // ✅ 4. Kiểm tra trùng email, username hoặc phone
    const existing = await User.findOne({
      $or: [{ email }, { username }, { phone }],
    });
    if (existing) {
      return res.status(400).send({ error: 'Email, username hoặc số điện thoại đã tồn tại!' });
    }

    // ✅ 5. Tạo user mới
    const user = new User({
      name,
      email,
      username,
      password,
      phone,
      role: role && ['admin', 'guest'].includes(role.toLowerCase()) ? role : 'guest',
    });

    await user.save();
    const token = await user.generateAuthToken();

    res.status(201).send({
      message: '✅ Tạo user thành công!',
      user,
      token,
    });
  } catch (e) {
    console.error('❌ Lỗi khi tạo user:', e);
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🖼️ UPLOAD USER AVATAR
========================================================== */
router.post('/users/photo/:id', upload('users').single('file'), async (req, res, next) => {
  try {
    const { file } = req;
    const userId = req.params.id;

    if (!file) {
      return res.status(400).send({ error: 'Vui lòng chọn ảnh để tải lên!' });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).send({ error: 'Không tìm thấy user!' });

    // ✅ Lưu đường dẫn ảnh tương đối để hiển thị frontend
    user.imageurl = `/uploads/users/${file.filename}`;
    await user.save();

    res.status(200).send({
      message: '✅ Upload ảnh thành công!',
      imageUrl: user.imageurl,
      user,
    });
  } catch (e) {
    console.error('❌ Lỗi upload ảnh:', e);
    res.status(400).send({ error: e.message });
  }
});

/* ==========================================================
   🔑 LOGIN / LOGOUT
========================================================== */
router.post('/users/login', async (req, res) => {
  try {
    const user = await User.findByCredentials(req.body.username, req.body.password);
    const token = await user.generateAuthToken();
    res.send({ user, token });
  } catch (e) {
    res.status(400).send({
      error: { message: 'Tên đăng nhập hoặc mật khẩu không hợp lệ!' },
    });
  }
});

router.post('/users/logout', auth.simple, async (req, res) => {
  try {
    req.user.tokens = req.user.tokens.filter(t => t.token !== req.token);
    await req.user.save();
    res.send({ message: '✅ Đăng xuất thành công!' });
  } catch (e) {
    res.status(400).send(e);
  }
});

router.post('/users/logoutAll', auth.enhance, async (req, res) => {
  try {
    req.user.tokens = [];
    await req.user.save();
    res.send({ message: '✅ Đã đăng xuất khỏi tất cả thiết bị!' });
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   👥 GET USERS
========================================================== */
router.get('/users', auth.enhance, async (req, res) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).send({ error: 'Chỉ superadmin mới được xem danh sách users!' });
  }

  try {
    const users = await User.find({});
    res.send(users);
  } catch (e) {
    res.status(400).send(e);
  }
});

router.get('/users/me', auth.simple, async (req, res) => {
  try {
    res.send(req.user);
  } catch (e) {
    res.status(400).send(e);
  }
});

router.get('/users/:id', auth.enhance, async (req, res) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).send({ error: 'Chỉ superadmin mới được xem thông tin user này!' });
  }

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.sendStatus(404);
    res.send(user);
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   ✏️ UPDATE USERS
========================================================== */
router.patch('/users/me', auth.simple, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'phone', 'username', 'email', 'password'];
  const isValidOperation = updates.every(u => allowedUpdates.includes(u));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Cập nhật không hợp lệ!' });
  }

  try {
    const { user } = req;
    updates.forEach(update => (user[update] = req.body[update]));
    await user.save();
    res.send({ message: '✅ Cập nhật thành công!', user });
  } catch (e) {
    res.status(400).send(e);
  }
});

// 🛠️ Admin update user by id
router.patch('/users/:id', auth.enhance, async (req, res) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).send({ error: 'Chỉ superadmin mới được chỉnh sửa user!' });
  }

  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'phone', 'username', 'email', 'password', 'role'];
  const isValidOperation = updates.every(u => allowedUpdates.includes(u));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Cập nhật không hợp lệ!' });
  }

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.sendStatus(404);

    updates.forEach(update => (user[update] = req.body[update]));
    await user.save();

    res.send({ message: '✅ Đã cập nhật user thành công!', user });
  } catch (e) {
    res.status(400).send(e);
  }
});

/* ==========================================================
   ❌ DELETE USERS
========================================================== */
router.delete('/users/:id', auth.enhance, async (req, res) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).send({ error: 'Chỉ superadmin mới được xóa user!' });
  }

  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.sendStatus(404);
    res.send({ message: '🗑️ User deleted successfully!' });
  } catch (e) {
    res.status(400).send(e);
  }
});

router.delete('/users/me', auth.simple, async (req, res) => {
  try {
    await req.user.remove();
    res.send({ message: '🗑️ Tài khoản đã bị xóa!', user: req.user });
  } catch (e) {
    res.status(400).send(e);
  }
});

module.exports = router;
