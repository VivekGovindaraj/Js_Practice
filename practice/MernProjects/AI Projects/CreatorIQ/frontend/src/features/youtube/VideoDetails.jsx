import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {ArrowLeft, Eye, Heart,  MessageCircle, Share2} from 'lucide-react'
import StatCard from '../../componenets/common/StatCard'
import VideoAnalyticsChart from './VideoAnalyticsChart'
import VideoEngagement from './VideoEngagement'
import {getConnectedYoutubeAccounts} from '../../services/youtubeService'
const VideoDetails = () => {
    const {videoId}  = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const [accounts, setAccounts] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
       
            const fetchAccounts = async () => {
                 try{
                    setLoading(true);
                     setError(null);
                    const receivedAccounts = await getConnectedYoutubeAccounts();
                    console.log("Received Accounts:", receivedAccounts);
                    setAccounts(receivedAccounts?.data);
                    setLoading(false);
                 }   
                catch(error){
                
                    setError(error.resposne?.data?.message ||"Failed to fetch connnected youtube accounts");
                }finally{
                    setLoading(false);
                }
            }
      

        fetchAccounts()
    }, [])
  return (
    <section className="video-details-page">
        <div className="video-details-header">
            <div>
                <button className="back-button" onClick={() => navigate(-1)} >
                    <ArrowLeft size={18} />
                        Back
                </button>
                 <h2>Video Details</h2>
                    <p>View your video information and performance.</p>
                    <span>{accounts}</span>
            </div>
        </div>

        <div className="video-preview-card">
            <div className="video-preview-thumbnail">
                <img src="https://placehold.co/640x360/1e293b/ffffff?text=Video+Preview"   alt="Video preview"/>
            </div>

            <div className="video-preview-info">
                <h3>How to Build a Modern MERN Stack Application</h3>
                <p>
                    Learn how to build a full-stack application using
                    MongoDB, Express, React and Node.js.
                </p>

                <span>Published on Dec 28, 2026</span>
            </div>
        </div>

        <div className="video-details-stats mt-4">
            <StatCard title="Total Views" value="24.5k" change="+12.5% vs last month" icon={Eye} color="blue"/>
            <StatCard title="Likes" value="1.2K" change="+8.5% vs last month" icon={Heart} color="purple" />
            <StatCard title="Comments" value="245" change="+5.2% vs last month" icon={MessageCircle}  color="green"  />
             <StatCard title="Shares"  value="180"  change="+10.2% vs last month" icon={Share2}  color="orange"  />
        </div>

        <div className="video-information-card mt-4">
            <h3>Video Information</h3>
            <div className="video-information-content">
                <div className="video-description">
                    <h4>Description</h4>
                    <p>
                         Learn how to build a full-stack application using
                        MongoDB, Express, React and Node.js. This tutorial
                        covers backend development, frontend integration,
                        REST APIs and database management.
                    </p>
                </div>
                <div className="video-metadata">
                    <div>
                        <span>Published Date</span>
                        <strong>Dec 28, 2026</strong>
                    </div>

                    <div>
                        <span>Visibility</span>
                        <strong>Public</strong>
                    </div>

                    <div>
                        <span>Duration</span>
                        <strong>12:45</strong>
                    </div>
                </div>
            </div>

        </div>

        <VideoAnalyticsChart/>

        <VideoEngagement/>
         
    </section>
  )
}

export default VideoDetails 