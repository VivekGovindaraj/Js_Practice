import React,{useState} from 'react'
import {ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip} from 'recharts'
const ViewChart = () => {
    const [selectedRange, setSelectedRange] = useState("30")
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
            { date: "Dec 25", views: 2800 },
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
    const viewsData = chartData[selectedRange]
    const totalViews =  viewsData.reduce( (total, item) => total+ Number( item.views), 0)
  return (
    <div className="views-chart-card">
        <div className="views-chart-header">
            <div>
                <h3>Channel Performance</h3>
                <p>Views over the last {selectedRange} days</p>
                <div className="chart-total-views">
                   {totalViews.toLocaleString()} views
                </div>
                <div className="chart-trend">
                    <span>↑ 12.5%</span>
                    <small>vs previous period</small>
                </div>
            </div>
            <select name="" id="" value={selectedRange} onChange={(e) => setSelectedRange(e.target.value )} className="chart-filter">
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
            </select>
        </div>
        <div className="views-chart-container">
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart
                data={viewsData}
                margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                <defs>
                    <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                </defs>

                <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border-color)"
                />

                <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                />

                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                    tickFormatter={(value) =>
                        value >= 1000
                            ? `${value / 1000}K`
                            : value
                        }
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: "var(--bg-surface)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "10px",
                        color: "var(--text-primary)",
                        fontSize: "12px",
                    }}
                    labelStyle={{
                        color: "var(--text-secondary)",
                        fontWeight: 600,
                    }}
                    formatter={(value) => [
                        `${Number(value).toLocaleString()} views`,
                        "Views",
                    ]}
                    />

                <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#6366f1"
                    strokeWidth={3}
                    fill="url(#viewsGradient)"
                    activeDot={{ r: 6 }}
                />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
  )
}

export default ViewChart