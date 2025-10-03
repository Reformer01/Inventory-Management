import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { authenticateJWT } from '../middleware/auth.middleware';

const router = Router();

// Get user profile from JWT token
router.get('/profile', authenticateJWT, (req, res) => {
  try {
    const user = (req as any).user;
    res.json({
      sub: user.sub,
      email: user.email,
      name: user.name,
      picture: user.picture,
    });
  } catch (error) {
    console.error('Error getting profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Validate token endpoint
router.post('/validate', authenticateJWT, (req, res) => {
  res.json({ valid: true, user: (req as any).user });
});

export default router;
