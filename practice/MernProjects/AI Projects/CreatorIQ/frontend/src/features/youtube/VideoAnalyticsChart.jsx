import React, { useState } from 'react'
import {  TrendingUp} from 'lucide-react'
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
  
} from "recharts";

const VideoAnalyticsChart = () => {
 const [selectedRange, setSelectedRange] = useState("7")
    const chartData = {
    7: [
        { date: "Dec 23", views: 1200 },
        { date: "Dec 24", views: 1800 },
        { date: "Dec 25", views: 1500 },
        { date: "Dec 26", views: 2400 },
        { date: "Dec 27", views: 2100 },
        { date: "Dec 28", views: 3200 },
        { date: "Dec 29", views: 4100 },
    ],

    30: [
        { date: "Dec 01", views: 1200 },
        { date: "Dec 05", views: 1800 },
        { date: "Dec 09", views: 1500 },
        { date: "Dec 13", views: 2400 },
        { date: "Dec 17", views: 2100 },
        { date: "Dec 21", views: 3200 },
        { date: "Dec 29", views: 4100 },
    ],

    90: [
        { date: "Oct", views: 18000 },
        { date: "Mid Oct", views: 22000 },
        { date: "Nov", views: 26000 },
        { date: "Mid Nov", views: 31000 },
        { date: "Dec", views: 38000 },
        { date: "Mid Dec", views: 42000 },
        { date: "Late Dec", views: 48000 },
    ],
};

    const analyticsData = chartData[selectedRange ]

    const totalViews = analyticsData.reduce(
    (total, item) => total + item.views,
    0
    );
   
    const growthPercentage = 12.5;
  return (
   <section className="video-analytiics-card mt-3">
        <div className="video-analytics-header">
            <div>
                <h3>Video Performance</h3>
                <p>Track how your video views change over time.</p>
            </div>
            <div className="video-analytics-summary">
                <h2>{totalViews.toLocaleString()}</h2>
                <span>Total views</span>
                <span className="video-growth">
                    <TrendingUp size={14} />
                    +{growthPercentage}%
                    <small>vs previous period</small>
                </span>
            </div>
            <select name="" id="" className="chart-filter" value={selectedRange} 
            onChange={(e) => setSelectedRange(e.target.value)}
            >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
            </select>
        </div>

     <div className="video-analytics-chart">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData}>
                <defs>
                    <linearGradient id="videoViewsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                />

                <YAxis
                    tickFormatter={(value) =>
                        value >= 1000 ? `${value / 1000}K` : value
                    }
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: "var(--bg-surface)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "10px",
                        color: "var(--text-primary)",
                        fontSize: "12px",
                    }}
                    formatter={(value) => [
                        `${Number(value).toLocaleString()} views`,
                        "Views"
                    ]}
                />

                <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#videoViewsGradient)"
                />
            </AreaChart>
        </ResponsiveContainer>
     </div>
   </section>
  )
}

export default VideoAnalyticsChart