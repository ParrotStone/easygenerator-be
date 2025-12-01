import { Injectable, NestMiddleware } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { type Request, type Response } from 'express';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    req.requestId = uuidv4();
    res.setHeader('X-Request-Id', req.requestId);
    next();
  }
}
