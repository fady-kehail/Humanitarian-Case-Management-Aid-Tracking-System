import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { loginSchema } from '../validators/auth.validator';
import { validate } from '../middleware/validation.middleware';

const router = Router();
const authController = new AuthController();

router.post('/login', validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refresh);

export default router;
