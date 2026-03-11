import { Router } from 'express';
import { AidController } from '../controllers/aid.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { createAidDistributionSchema, updateAidStatusSchema } from '../validators/aid.validator';
import { Role } from '@prisma/client';

const router = Router();
const controller = new AidController();

router.use(authenticate);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/beneficiary/:id', controller.getByBeneficiary);
router.post('/', authorize(Role.ADMIN, Role.CASE_WORKER, Role.FIELD_OFFICER), validate(createAidDistributionSchema), controller.create);
router.patch('/:id/status', authorize(Role.ADMIN, Role.CASE_WORKER), validate(updateAidStatusSchema), controller.updateStatus);

export default router;
