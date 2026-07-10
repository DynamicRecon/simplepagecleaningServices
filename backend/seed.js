// seed.js
// Run with: node seed.js
const mongoose = require('mongoose');
require('dotenv').config();
const Job = require('./models/Job');

const jobs = [
  {
    title: 'Mopping',
    description: 'A thorough mop of all hard-surface floors — kitchens, bathrooms, and hallways.',
    img_url: 'http://localhost:8080/uploads/mopping.jpg',
    price: 45,
  },
  {
    title: 'Spring Cleaning',
    description: 'A deep, top-to-bottom clean covering baseboards, windowsills, and everything in between.',
    img_url: 'http://localhost:8080/uploads/springcleaning.jpg',
    price: 120,
  },
  {
    title: 'Vacuuming',
    description: 'Full-home carpet and rug vacuuming, including stairs and upholstery.',
    img_url: 'http://localhost:8080/uploads/vacuuming.jpg',
    price: 35,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    const created = await Job.insertMany(jobs);
    console.log(`Seeded ${created.length} jobs:`);
    created.forEach((job) => console.log(`  - ${job.title} (${job._id})`));
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
};

seedDatabase();