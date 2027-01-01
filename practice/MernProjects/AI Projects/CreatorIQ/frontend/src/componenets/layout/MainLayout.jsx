import Sidebar from "./SideBar";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";
import {Outlet} from "react-router-dom";

const MainLayout = () => {
  return (
    <>
    <div className="app-layout">
      <Sidebar />

      <div className="app-main">
        <TopBar />

        <main className="main-content">
          <Outlet />
        </main>
      </div>

       <BottomNav />    
    </div>
    </>
  )
}

export default MainLayout