import React from 'react'
import { Heart, Icon, MessageCircle, Share2} from "lucide-react";

const VideoEngagement = () => {
    const engagementData = [
    {
        id: 1,
        title: "Likes",
        value: "1,240",
        percentage: "+8.5%",
        icon: Heart,
        color: "purple",
    },
    {
        id: 2,
        title: "Comments",
        value: "245",
        percentage: "+5.2%",
        icon: MessageCircle,
        color: "blue",
    },
    {
        id: 3,
        title: "Shares",
        value: "180",
        percentage: "+10.2%",
        icon: Share2,
        color: "green",
    },
];

  return (
    <section className="video-engagement-card mt-3">
        <h3>Audience Engagement</h3>
        <p>Understand how viewers interact with your video.</p>

        <div className="engagement-grid">
            {
                engagementData.map( (item) => {
                    const Icon = item.icon
                    return(
                    
                    <div className="engagement-item" key={item.id}>
                        <div className={`engagement-icon ${item.color}`}>
                            <Icon size={20}/>
                        </div>

                        <div className="engagement-info">
                            <span>{item.title}</span>
                            <h4>{item.value}</h4>
                            <small>{item.percentage} vs previous period</small>
                        </div>

                    </div>
                )})
            }
        </div>
    </section>
  )
}

export default VideoEngagement