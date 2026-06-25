const mongoose = require('mongoose');
const User = require('./models/User');
const Crop = require('./models/Crop');
const Reminder = require('./models/Reminder');
require('dotenv').config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const users = await User.find().select('name email role isActive lastLogin createdAt');
    console.log('Users:', users.length);
    users.forEach((u) => console.log(u.toObject()));
    const crops = await Crop.find();
    console.log('Crops:', crops.length);
    const reminders = await Reminder.find();
    console.log('Reminders:', reminders.length);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
  }
})();