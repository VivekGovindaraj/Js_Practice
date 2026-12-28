import {Search, Bell, ChevronDown} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';


const TopBar = () => {
  return (
    <>
    <header className='topbar'>
        <div className='topbar-heading'>
            <h5>Dashboard</h5>
            <p>Welcome back to your workspace</p>

        </div>
        <div className="topbar-actions">
            <button type="button" className="topbar-icon-button" aria-label="search">
                <Search size={19}/>
            </button>

            <button type="button" className="topbar-icon-button notification-button"
             aria-label="Notifications">
                <Bell size={19}/>
                <span className="notification-dot"></span>
            </button>

            <ThemeToggle/>
            <div className='topbar-profile'>
                <div className='profile-avatar'>V</div>

                <div className="profile-info">
                    <span className="profile-name">Creator</span>
                    <span className="profile-role">Free Plan</span>
                </div>
                <ChevronDown size={19}/>
            </div>
        </div>

    </header>
    </>
  )
}

export default TopBar