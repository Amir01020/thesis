require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const PORT = process.env.PORT || 5000;

const seedAdmin = async () => {
  try {
    const adminCount = await User.count();
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        password: hashedPassword
      });
      console.log('Default admin created: admin / admin123');
    }
  } catch (err) {
    console.error('Error seeding admin:', err);
  }
};

sequelize.sync({ alter: true }).then(async () => {
  await seedAdmin();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`DB Name: ${process.env.DB_NAME || 'portfolio.sqlite'}`);
  });
}).catch(err => {
  console.error('Unable to connect to the database:', err);
});
