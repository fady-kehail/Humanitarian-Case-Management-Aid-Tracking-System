import { Router } from 'express';
import { CaseController } from '../controllers/case.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { createCaseSchema, addCaseNoteSchema, updateCaseStatusSchema } from '../validators/case.validator';
import { Role } from '@prisma/client';

const router = Router();
const controller = new CaseController();

router.use(authenticate);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', authorize(Role.ADMIN, Role.CASE_WORKER), validate(createCaseSchema), controller.create);
router.patch('/:id', authorize(Role.ADMIN, Role.CASE_WORKER), controller.update);
router.post('/:id/notes', authorize(Role.ADMIN, Role.CASE_WORKER, Role.FIELD_OFFICER), validate(addCaseNoteSchema), controller.addNote);
router.patch('/:id/status', authorize(Role.ADMIN, Role.CASE_WORKER), validate(updateCaseStatusSchema), controller.update);

export default router;
