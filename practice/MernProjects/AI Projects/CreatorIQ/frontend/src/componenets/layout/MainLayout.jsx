import Sidebar from "./SideBar";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";

const MainLayout = ({children}) => {
  return (
    <>
    <div className="app-layout">
      <Sidebar />

      <div className="app-main">
        <TopBar />

        <main className="main-content">
          {children}
        </main>
      </div>

       <BottomNav />    
    </div>
    </>
  )
}

export default MainLayout