import { LayoutDashboard,  PlaySquare,
  ChartNoAxesCombined,
  Sparkles,
  Settings,
  UserRound,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navigation = [
    {
      title: "WORKSPACE",
      items: [
        { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { label: "YouTube", icon:  PlaySquare, path:"/youtube" },
        { label: "Analytics", icon: ChartNoAxesCombined, path:"/analytics" },
        { label: "AI Studio", icon: Sparkles, path:"/ai" },
      ],
    },
        {
            title: "PREFERENCES",
            items:[ 
                {label:'Profile', icon: UserRound, path: "/profile"},
                { label: "Settings", icon: Settings, path: "/settings"}
            ]
        }
    ]

return (
    <>
     <aside className="sidebar">
        <div className="sidebar-brand">
            <div className="brand-logo">C</div>
            <span className="brand-name">CreatorIQ</span>
        </div>

        <nav className="sidebar-navigation">
            {
                navigation.map( (section) => (
                    <div className="sidebar-section" key={section.title}>
                        <p className="sidebar-section-title">{section.title}</p>
                        {
                            section.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink to={item.path} className="sidebar-link" key={item.label}>
                                        <Icon size={18}/>
                                        <span>{item.label}</span>
                                    </NavLink>
                                )
                            })
                        }
                    </div>
                ))
            }

        </nav>
     </aside>
    </>
)

}

export default Sidebar;