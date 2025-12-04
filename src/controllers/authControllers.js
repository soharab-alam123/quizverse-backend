const bcrypt = require('bcryptjs');
const User = require('../models/UserModel');
const { generateToken } = require('../utils/jwtStrategy');

// Controllers for authentication 
const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });

    const token = generateToken(newUser._id, newUser.role);
    res.cookie('token', token, { httpOnly: true });
    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
};


// Controllers for login
const login = async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body,"login");
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid password' });

    const token = generateToken(user._id, user.role);
    res.cookie('token', token, { httpOnly: true });
    res.status(200).json({ message: 'Login successful', user, token });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};


// Controllers for logout
const logout = (req, res) => {
    try {
       res.cookie('token', '', { httpOnly: true });
        res.status(200).json({ message: 'Logout successful' });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// controllers for forget password
const forgetPassword = (req, res) => {
    try {
        console.log(req.body,"forgetPassword");
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }
        res.status(200).json({ message: 'Reset link sent if email exists' });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// controllers for reset password
const resetPassword = async (req, res) => {
    try {
        console.log(req.body, "resetPassword");

        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        // Hash the new password
        const hashedPassword = bcrypt.hashSync(password, 10);

        // Update user password
        const user = await User.findOneAndUpdate(
            { email: email },
            { $set: { password: hashedPassword } },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json({ message: 'Password reset successful' });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


// controllers for update 
const updatePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { oldPassword, newPassword, confirmPassword } = req.body;

        // Validate input
        if (!oldPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ message: 'All password fields are required' });
        }

        // Check if newPassword and confirmPassword match
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: 'New password and confirm password do not match' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if old password is correct
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Old password is incorrect' });
        }

        // Hash and update the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// controllers for profile
const profile = async (req, res) => {
    try {
        const userId = req.user._id; 
        const updates = req.body;

        const updatedUser = await User.findByIdAndUpdate(userId, updates, {
            new: true, // return the updated document
            runValidators: true, // apply schema validators
        });

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// controllers for me
const me = (req, res) => {
    try {
        console.log(req.body,"me");
        res.status(200).json(req.user);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { register, login, logout, forgetPassword, resetPassword, updatePassword, profile, me };

