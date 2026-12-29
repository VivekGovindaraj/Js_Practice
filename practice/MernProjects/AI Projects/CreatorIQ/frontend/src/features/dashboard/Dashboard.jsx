import React from 'react'
import StatCard from '../../componenets/common/StatCard'
import { Eye, Heart, User, Clock3 } from 'lucide-react'
import ViewChart from './ViewChart'
import RecentVidoes from './RecentVidoes'
import Loader from '../../componenets/common/Loader'
import EmptyState from '../../componenets/common/EmptyState'



const Dashboard = () => {
  return (
    <>
    
        <section className='dashboard-page'>
            <div  className="dsahboard-header">
                <div >
                    <div>
                        <h2>Overview</h2>
                        <p>Track your channel performance and manage your creator journey.</p>
                    </div>
                </div>

                <div className="dashboard-header-actions">
                    <button type="button" className='dashboard-date-button'>
                        <span>Last 30 days</span>
                    </button>
                    <button type="button" className="dashboard-primary-button">
                        + Connect Channel
                    </button>
                </div>
            </div>
        </section>

        <section className='mt-3'>
            <div className="dashboard-stats">
                <StatCard title="Total Views" value="145.k"  change="+12.5 % vs last month"
                    icon={Eye} color="blue"
                />

                <StatCard title="Subscribers" value="145.k"  change="+9.5 % vs last month"
                    icon={User} color="purple"
                />
                <StatCard title="Watch Time" value="4000 hrs"  change="19.5 % vs last month"
                    icon={Clock3} color="green"
                />
                <StatCard title="Engagement" value="7.2%"  change="1.5 % vs last month"
                    icon={Heart} color="orange"
                />
            </div>
            <ViewChart/>
            <RecentVidoes/>
        </section>
    </>
  )
}

export default Dashboard