import type { Request, Response } from "express";

const getHealthStatus = (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: `server is healthy`,
  });
};

export { getHealthStatus };
