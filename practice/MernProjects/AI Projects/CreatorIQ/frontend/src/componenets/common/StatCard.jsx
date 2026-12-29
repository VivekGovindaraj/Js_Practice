import React from 'react'

const StatCard = ({title, value, change, icon:Icon, color}) => {
  return (
    <>
        <div className="stat-card">
            <div className="stat-card-top">
                <span className="stat-card-title">{title}</span>
                <div className={`stat-card-icon ${color}`}>
                    <Icon size={20}/>
                </div>
            </div>
            <h3 className='stat-card-value'>{value}</h3>
            <span className="stat-card-change">{change}</span>
        </div>
    </>
  )
}

export default StatCard