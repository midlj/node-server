const mongoose = require('mongoose');
const Product = require('../src/models/Product');
const Category = require('../src/models/Category');
const User = require('../src/models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom';

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});
  await Category.deleteMany({});
  await User.deleteMany({});

  const cat1 = await Category.create({ name: 'Electronics' });
  const cat2 = await Category.create({ name: 'Books' });

  const prod1 = await Product.create({
    title: 'Smartphone',
    description: 'Latest model',
    price: 699,
    inventory: 50,
    categories: [cat1._id],
    images: [],
  });
  const prod2 = await Product.create({
    title: 'Novel',
    description: 'Bestselling book',
    price: 19.99,
    inventory: 100,
    categories: [cat2._id],
    images: [],
  });

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@example.com',
    password: 'admin123', // plain text, will be hashed by pre-save hook
    role: 'admin',
  });
  const user = await User.create({
    name: 'User',
    email: 'user@example.com',
    password: 'user123', // plain text, will be hashed by pre-save hook
    role: 'user',
  });
  const manager = await User.create({
    name: 'Manager',
    email: 'manager@example.com',
    password: 'manager123', // plain text, will be hashed by pre-save hook
    role: 'manager',
  });

  console.log('Seed data created');
  process.exit();
}

seed();
