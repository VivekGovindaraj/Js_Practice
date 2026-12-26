import {Router} from 'express'
import { protect } from '../middlewares/authMidldleware.js';
import { connectYouTube, getConnectedYouTubeChannel, youtubeCallback, getYoutubeVidoes } from '../controllers/socialAccountController.js';
import {getYoutubeChannelAnalytics, getYoutubeVideoAnalytics} from '../controllers/youtubeAnalyticsController.js'
const router = Router();

router.get('/youtube/connect', protect, connectYouTube)
.get('/youtube/callback', youtubeCallback)
.get('/youtube/:accountId', protect, getConnectedYouTubeChannel)
.get('/youtube/:accountId/analytics', protect, getYoutubeChannelAnalytics)
.get('/youtube/:accountId/analytics/:videoId', protect, getYoutubeVideoAnalytics)
.get("/youtube/:accountId/vidoes", protect, getYoutubeVidoes);
export default router;