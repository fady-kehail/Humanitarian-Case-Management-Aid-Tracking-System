import { Request, Response, NextFunction } from 'express';
import { DashboardService } from '../services/dashboard.service';

const dashboardService = new DashboardService();

export class DashboardController {
  async getSummary(req: Request, res: Response, next: NextFunction) {
    try {
      const summary = await dashboardService.getSummary();
      res.json({ status: 'success', data: summary });
    } catch (error) {
      next(error);
    }
  }

  async getTrends(req: Request, res: Response, next: NextFunction) {
    try {
      const trends = await dashboardService.getTrends();
      res.json({ status: 'success', data: trends });
    } catch (error) {
      next(error);
    }
  }

  async getPriorityDistribution(req: Request, res: Response, next: NextFunction) {
    try {
      const distribution = await dashboardService.getPriorityDistribution();
      res.json({ status: 'success', data: distribution });
    } catch (error) {
      next(error);
    }
  }

  async getAidByType(req: Request, res: Response, next: NextFunction) {
    try {
      const aid = await dashboardService.getAidByType();
      res.json({ status: 'success', data: aid });
    } catch (error) {
      next(error);
    }
  }
}
