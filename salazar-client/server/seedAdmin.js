import bcrypt from 'bcryptjs';
import User from './models/User.js';

export const seedAdmin = async () => {
  const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || '');

  if (!email || !password) {
    return;
  }

  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await User.create({
    firstName: process.env.ADMIN_FIRST_NAME || 'Admin',
    lastName: process.env.ADMIN_LAST_NAME || 'User',
    age: process.env.ADMIN_AGE || '21',
    gender: process.env.ADMIN_GENDER || 'other',
    contactNumber: process.env.ADMIN_CONTACT_NUMBER || '09123456789',
    email,
    role: 'admin',
    username: String(process.env.ADMIN_USERNAME || email.split('@')[0]).trim().toLowerCase(),
    password: passwordHash,
    address: process.env.ADMIN_ADDRESS || 'N/A',
    isActive: true,
  });
};
