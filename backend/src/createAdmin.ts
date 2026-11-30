
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import mongoose from 'mongoose';

import { connectDB } from './config/database';
import { Admin } from './models';

async function createAdmin() {
  const rl = readline.createInterface({ input, output });

  try {
    await connectDB();

    const email = 'sathishankarvs@gmail.com';

    // Check whether this admin already exists
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log('An admin account with this email already exists.');
      return;
    }

    const password = await rl.question('Enter your new admin password: ');
    const confirmPassword = await rl.question('Confirm your password: ');

    if (password.length < 8) {
      console.log('Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      console.log('Passwords do not match.');
      return;
    }

    const admin = new Admin({
      name: 'Sathish',
      email,
      password,
      role: 'superadmin',
      isActive: true,
    });

    // Admin model automatically hashes the password
    await admin.save();

    console.log('\nAdmin account created successfully!');
    console.log('Email:', email);
    console.log('Role: superadmin');
    console.log('You can now log in to your admin dashboard.');

  } catch (error) {
    console.error('Admin creation failed:', error);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

createAdmin();
