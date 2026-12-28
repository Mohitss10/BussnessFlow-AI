import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import assistantRoutes from './assistantRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/assistant', assistantRoutes);

export default router;
