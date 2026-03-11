import { Request, Response, NextFunction } from 'express';
import { CaseService } from '../services/case.service';

const caseService = new CaseService();

export class CaseController {
  async create(req: any, res: Response, next: NextFunction) {
    try {
      const caseRecord = await caseService.create(req.body, req.user.userId);
      res.status(201).json({ status: 'success', data: caseRecord });
    } catch (error) {
      next(error);
    }
  }

  async update(req: any, res: Response, next: NextFunction) {
    try {
      const caseRecord = await caseService.update(req.params.id, req.body, req.user.userId);
      res.json({ status: 'success', data: caseRecord });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const caseRecord = await caseService.getById(req.params.id);
      res.json({ status: 'success', data: caseRecord });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const cases = await caseService.findAll(req.query);
      res.json({ status: 'success', data: cases });
    } catch (error) {
      next(error);
    }
  }

  async addNote(req: any, res: Response, next: NextFunction) {
    try {
      const { content, isPrivate } = req.body;
      const note = await caseService.addNote(req.params.id, content, !!isPrivate, req.user.userId);
      res.status(201).json({ status: 'success', data: note });
    } catch (error) {
      next(error);
    }
  }
}
