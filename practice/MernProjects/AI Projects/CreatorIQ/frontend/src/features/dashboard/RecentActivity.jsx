
import {
  Activity,
  Plug,
  ChartNoAxesCombined,
  Video,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "YouTube channel connected",
    description: "Your channel Tamizhaga Kural was connected successfully.",
    time: "2 hours ago",
    type: "connected",
  },
  {
    id: 2,
    title: "Video analytics updated",
    description: "Analytics data was synchronized successfully.",
    time: "5 hours ago",
    type: "analytics",
  },
  {
    id: 3,
    title: "New video published",
    description: "Your latest video is now available on YouTube.",
    time: "Yesterday",
    type: "video",
  },
  {
    id: 4,
    title: "AI content generated",
    description: "A new collection of video title ideas was generated.",
    time: "Yesterday",
    type: "ai",
  },
];

const activityIcons = {
  connected: Plug,
  analytics: ChartNoAxesCombined,
  video: Video,
  ai: Sparkles,
};

const RecentActivity = () => {
  return (
    <section className="recent-activity-card">
      <div className="recent-activity-header">
        <div>
          <h3>Recent Activity</h3>
          <p>Latest updates from your workspace</p>
        </div>
        <Activity size={20} />
      </div>

      <div className="activity-list">
       {activities.map((activity) => {
    const Icon = activityIcons[activity.type];

    return (
        <div className="activity-item" key={activity.id}>
            <div className={`activity-icon ${activity.type}`}>
                <Icon size={18} strokeWidth={2} />
            </div>

            <div className="activity-content">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
            </div>

            <span className="activity-time">
                {activity.time}
            </span>
        </div>
    );
})}
      </div>
    </section>
  );
};

export default RecentActivity;
