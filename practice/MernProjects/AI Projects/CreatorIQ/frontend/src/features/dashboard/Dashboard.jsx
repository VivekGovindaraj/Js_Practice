import React from 'react'

const Dashboard = () => {
  return (
    <>
        <section>
            <div className='dashboard-page'>
                <div className="dsahboard-header">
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
    </>
  )
}

export default Dashboard