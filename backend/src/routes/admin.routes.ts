import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { AuditController } from '../controllers/audit.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();
const adminController = new AdminController();
const auditController = new AuditController();

router.use(authenticate);

// Admin User Management
router.get('/users', authorize(Role.ADMIN), adminController.getUsers);
router.post('/users', authorize(Role.ADMIN), adminController.createUser);
router.patch('/users/:id', authorize(Role.ADMIN), adminController.updateUser);

// Audit Logs
router.get('/audit-logs', authorize(Role.ADMIN, Role.DATA_ANALYST), auditController.getLogs);

export default router;
