const bcrypt = require('bcrypt');//for hashing passwords
const jwt = require('jsonwebtoken');//for generating tokens
const { User } = require('../models');//get user model
require('dotenv').config();//for environment variables

exports.register = async (req, res) => { 
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists.' });
    }

    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    //save to database
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword
    });

    console.log("New user is added.", newUser.username);

    
    res.status(201).json({ message: 'Registration successful!' });

  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(500).json({ message: 'Server error' });
  }
};



// Login a user
//Express route handler method
exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password.' });
    }

    
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    console.log("✅ Login successful:", user.username);

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email
      }
    });

  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: 'Server error' });
  }
};



