import {Router} from 'express'
import { protect } from '../middlewares/authMidldleware.js';
import { connectYouTube, getConnectedYouTubeChannel, youtubeCallback } from '../controllers/socialAccountController.js';


const router = Router();

router.get('/youtube/connect', protect, connectYouTube)
.get('/youtube/callback', youtubeCallback)
.get('/youtube/:accountId', protect, getConnectedYouTubeChannel)
export default router;