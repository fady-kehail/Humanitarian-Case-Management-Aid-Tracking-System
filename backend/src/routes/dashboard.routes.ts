import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const controller = new DashboardController();

router.use(authenticate);

router.get('/summary', controller.getSummary);
router.get('/trends', controller.getTrends);
router.get('/priority-distribution', controller.getPriorityDistribution);
router.get('/aid-by-type', controller.getAidByType);

export default router;
