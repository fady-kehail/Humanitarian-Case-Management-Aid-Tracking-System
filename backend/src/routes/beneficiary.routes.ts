import { Router } from 'express';
import { BeneficiaryController } from '../controllers/beneficiary.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { beneficiarySchema, updateBeneficiarySchema } from '../validators/beneficiary.validator';
import { Role } from '@prisma/client';

const router = Router();
const controller = new BeneficiaryController();

router.use(authenticate);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', authorize(Role.ADMIN, Role.CASE_WORKER, Role.FIELD_OFFICER), validate(beneficiarySchema), controller.create);
router.patch('/:id', authorize(Role.ADMIN, Role.CASE_WORKER, Role.FIELD_OFFICER), validate(updateBeneficiarySchema), controller.update);
router.delete('/:id', authorize(Role.ADMIN), controller.delete);

export default router;
