import { LayoutDashboard, PlaySquare,ChartNoAxesCombined,Sparkles,UserRound,} from "lucide-react";
import { NavLink } from "react-router-dom";


const BottomNav = () => {
     const navigation = [
        { label: "Home", icon: LayoutDashboard, path: "/dashboard" },
        { label: "YouTube", icon: PlaySquare, path:"/youtube" },
        { label: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
        { label: "AI Studio", icon: Sparkles, path:"/ai" },
        { label: "Profile", icon: UserRound, path: "/profile" },
    ];
  return (
    <nav className="bottom-nav">
      {navigation.map((item, index) => {
        const Icon = item.icon;

        return (
          <NavLink
           to={item.path}
            className={`bottom-nav-item `}
            key={item.label}
          >
            <Icon size={21} strokeWidth={2} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  )
}

export default BottomNav