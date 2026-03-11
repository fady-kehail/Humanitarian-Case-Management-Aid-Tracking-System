import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';

const userService = new UserService();

export class AdminController {
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.findAll();
      res.json({ status: 'success', data: users });
    } catch (error) {
      next(error);
    }
  }

  async createUser(req: any, res: Response, next: NextFunction) {
    try {
      const user = await userService.create(req.body, req.user.userId);
      res.status(201).json({ status: 'success', data: user });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req: any, res: Response, next: NextFunction) {
    try {
      const user = await userService.update(req.params.id, req.body, req.user.userId);
      res.json({ status: 'success', data: user });
    } catch (error) {
      next(error);
    }
  }
}
