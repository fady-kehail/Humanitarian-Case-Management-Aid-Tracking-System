import { Request, Response, NextFunction } from 'express';
import { AidService } from '../services/aid.service';

const aidService = new AidService();

export class AidController {
  async create(req: any, res: Response, next: NextFunction) {
    try {
      const distribution = await aidService.create(req.body, req.user.userId);
      res.status(201).json({ status: 'success', data: distribution });
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req: any, res: Response, next: NextFunction) {
    try {
      const distribution = await aidService.updateStatus(req.params.id, req.body.status, req.user.userId);
      res.json({ status: 'success', data: distribution });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const distribution = await aidService.getById(req.params.id);
      res.json({ status: 'success', data: distribution });
    } catch (error) {
      next(error);
    }
  }

  async getByBeneficiary(req: Request, res: Response, next: NextFunction) {
    try {
      const history = await aidService.getByBeneficiary(req.params.id);
      res.json({ status: 'success', data: history });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const distributions = await aidService.findAll(req.query);
      res.json({ status: 'success', data: distributions });
    } catch (error) {
      next(error);
    }
  }
}
