import { Request, Response, NextFunction } from 'express';
import { BeneficiaryService } from '../services/beneficiary.service';

const beneficiaryService = new BeneficiaryService();

export class BeneficiaryController {
  async create(req: any, res: Response, next: NextFunction) {
    try {
      const beneficiary = await beneficiaryService.create(req.body, req.user.userId);
      res.status(201).json({ status: 'success', data: beneficiary });
    } catch (error) {
      next(error);
    }
  }

  async update(req: any, res: Response, next: NextFunction) {
    try {
      const beneficiary = await beneficiaryService.update(req.params.id, req.body, req.user.userId);
      res.json({ status: 'success', data: beneficiary });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: any, res: Response, next: NextFunction) {
    try {
      await beneficiaryService.delete(req.params.id, req.user.userId);
      res.json({ status: 'success', message: 'Beneficiary deleted successfully (soft delete)' });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const beneficiary = await beneficiaryService.findById(req.params.id);
      res.json({ status: 'success', data: beneficiary });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await beneficiaryService.findAll(req.query);
      res.json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  }
}
