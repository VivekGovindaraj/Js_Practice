import {Router} from 'express'
import { protect } from '../middlewares/authMidldleware.js';
import { connectYouTube, youtubeCallback } from '../controllers/socailAccountController.js';


const router = Router();

router.get('/youtube/connect', protect, connectYouTube)
.get('/youtube/callback', youtubeCallback)
export default router;