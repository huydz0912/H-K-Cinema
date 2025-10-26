const jwt = require('jsonwebtoken');
const User = require('../models/user');

/**
 * 🧩 Middleware cơ bản — yêu cầu user phải đăng nhập
 */
const simple = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) throw new Error('Thiếu token xác thực!');

    const token = authHeader.replace('Bearer ', '').trim();
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mySecret');

    const user = await User.findOne({
      _id: decoded._id || decoded.id,
      'tokens.token': token,
    });

    if (!user) throw new Error('Không tìm thấy user hợp lệ!');

    req.token = token;
    req.user = user;
    next();
  } catch (e) {
    res.status(401).send({ error: 'Vui lòng đăng nhập để tiếp tục!' });
  }
};

/**
 * 🧩 Middleware nâng cao — yêu cầu role là admin hoặc superadmin
 */
const enhance = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) throw new Error('Thiếu token xác thực!');

    const token = authHeader.replace('Bearer ', '').trim();
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mySecret');

    const user = await User.findOne({
      _id: decoded._id || decoded.id,
      'tokens.token': token,
    });

    if (!user) throw new Error('Không tìm thấy user hợp lệ!');
    if (!['admin', 'superadmin'].includes(user.role)) {
      return res.status(403).send({ error: 'Bạn không có quyền truy cập!' });
    }

    req.token = token;
    req.user = user;
    next();
  } catch (e) {
    res.status(401).send({ error: 'Xác thực thất bại hoặc token không hợp lệ!' });
  }
};

module.exports = { simple, enhance };
