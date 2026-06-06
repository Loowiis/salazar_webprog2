import bcrypt from 'bcryptjs';
import express from 'express';
import User from '../models/User.js';

const router = express.Router();

const normalizeUserInput = (body) => ({
  firstName: String(body.firstName ?? '').trim(),
  lastName: String(body.lastName ?? '').trim(),
  age: String(body.age ?? '').trim(),
  gender: String(body.gender ?? '').trim().toLowerCase(),
  contactNumber: String(body.contactNumber ?? '').trim(),
  email: String(body.email ?? '').trim().toLowerCase(),
  role: String(body.role ?? 'editor').trim().toLowerCase(),
  username: String(body.username ?? '').trim().toLowerCase(),
  password: String(body.password ?? ''),
  address: String(body.address ?? '').trim(),
  isActive: typeof body.isActive === 'boolean' ? body.isActive : true,
});

const validateUser = (user, { requireProfileFields = true, requirePassword = true } = {}) => {
  const errors = {};

  [
    ['firstName', 'First name'],
    ['lastName', 'Last name'],
    ['email', 'Email'],
    ['username', 'Username'],
  ].forEach(([key, label]) => {
    if (!user[key]) errors[key] = `${label} is required.`;
  });

  if (requirePassword && !user.password) {
    errors.password = 'Password is required.';
  }

  if (requireProfileFields) {
    [
      ['age', 'Age'],
      ['gender', 'Gender'],
      ['contactNumber', 'Contact number'],
      ['role', 'Role'],
      ['address', 'Address'],
    ].forEach(([key, label]) => {
      if (!user[key]) errors[key] = `${label} is required.`;
    });
  }

  if (user.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (user.password && user.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (user.username && /\s/.test(user.username)) {
    errors.username = 'Username must not contain spaces.';
  }

  if (user.contactNumber && !/^\d{11}$/.test(user.contactNumber)) {
    errors.contactNumber = 'Contact number must be exactly 11 digits.';
  }

  if (user.age && !/^\d+$/.test(user.age)) {
    errors.age = 'Age must be a number only.';
  }

  return errors;
};

const userExists = async ({ email, username, excludeId }) => {
  const matches = await User.findOne({
    $and: [
      { _id: { $ne: excludeId } },
      { $or: [{ email }, { username }] },
    ],
  });

  if (!matches) return {};

  return {
    ...(matches.email === email ? { email: 'Email address already exists.' } : {}),
    ...(matches.username === username ? { username: 'Username already exists.' } : {}),
  };
};

router.get('/', async (_req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: 1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const input = normalizeUserInput(req.body);
    const errors = {
      ...validateUser(input),
      ...(await userExists(input)),
    };

    if (Object.keys(errors).length) {
      return res.status(400).json({ errors });
    }

    const password = await bcrypt.hash(input.password, 10);
    const user = await User.create({ ...input, password });
    return res.status(201).json(user);
  } catch (error) {
    return next(error);
  }
});

router.post('/register', async (req, res, next) => {
  try {
    const input = normalizeUserInput({
      ...req.body,
      role: 'viewer',
      username: req.body.username || req.body.email,
      age: req.body.age || '',
      gender: req.body.gender || '',
      contactNumber: req.body.contactNumber || '',
      address: req.body.address || '',
    });
    const errors = {
      ...validateUser(input, { requireProfileFields: false }),
      ...(await userExists(input)),
    };

    if (Object.keys(errors).length) {
      return res.status(400).json({ errors });
    }

    const password = await bcrypt.hash(input.password, 10);
    const user = await User.create({ ...input, password });
    return res.status(201).json({ user: user.toJSON() });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body.email ?? '').trim().toLowerCase();
    const password = String(req.body.password ?? '');
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password. Please try again.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'This account is inactive.' });
    }

    return res.json({ user: user.toJSON() });
  } catch (error) {
    return next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const input = normalizeUserInput(req.body);
    const errors = {
      ...validateUser(input, { requirePassword: Boolean(input.password) }),
      ...(await userExists({ ...input, excludeId: req.params.id })),
    };

    if (Object.keys(errors).length) {
      return res.status(400).json({ errors });
    }

    const update = { ...input };
    delete update.password;

    if (input.password) {
      update.password = input.password.startsWith('$2')
        ? input.password
        : await bcrypt.hash(input.password, 10);
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json(user);
  } catch (error) {
    return next(error);
  }
});

router.patch('/:id/status', async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: Boolean(req.body.isActive) },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json(user);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

export default router;
