import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateJWT } from '../middleware/auth.middleware';
import User from '../models/User.model';

const router = Router();

// Get user data
router.get('/:userId/data', authenticateJWT, async (req, res) => {
  try {
    const user = await User.findOne({ auth0Id: req.params.userId });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.data);
  } catch (error) {
    console.error('Error fetching user data:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user data (full replacement)
router.put('/:userId/data', authenticateJWT, async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { auth0Id: req.params.userId },
      { $set: { data: req.body } },
      { new: true, upsert: true }
    );
    res.json(user?.data);
  } catch (error) {
    console.error('Error updating user data:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Check if user exists
router.get('/:userId/exists', authenticateJWT, async (req, res) => {
  try {
    const user = await User.findOne({ auth0Id: req.params.userId });
    res.json({ exists: !!user });
  } catch (error) {
    console.error('Error checking user existence:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new user with empty data
router.post('/:userId/initialize', authenticateJWT, async (req, res) => {
  try {
    const existingUser = await User.findOne({ auth0Id: req.params.userId });

    if (existingUser) {
      return res.status(200).json({ message: 'User already exists', data: existingUser.data });
    }

    // Create new user with empty data structure
    const newUser = new User({
      auth0Id: req.params.userId,
      email: (req as any).user?.email || `${req.params.userId}@example.com`,
      data: {
        userId: req.params.userId,
        products: [],
        suppliers: [],
        purchaseOrders: [],
        alerts: [],
        salesOrders: [],
        invoices: [],
        shipments: [],
        vendorPayments: [],
        bills: [],
        serialNumbers: [],
        batches: [],
      },
    });

    await newUser.save();
    res.status(201).json({
      message: 'User initialized successfully',
      data: newUser.data
    });
  } catch (error) {
    console.error('Error initializing user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
