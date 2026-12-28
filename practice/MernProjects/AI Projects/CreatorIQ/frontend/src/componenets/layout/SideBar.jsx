import { LayoutDashboard,  PlaySquare,
  ChartNoAxesCombined,
  Sparkles,
  Settings,
  UserRound,
} from "lucide-react";

const Sidebar = () => {
  const navigation = [
    {
      title: "WORKSPACE",
      items: [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "YouTube", icon:  PlaySquare },
        { label: "Analytics", icon: ChartNoAxesCombined },
        { label: "AI Studio", icon: Sparkles },
      ],
    },
        {
            title: "PREFERENCES",
            items:[ 
                {label:'Profile', icon: UserRound},
                { label: "Settings", icon: Settings }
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
                                    <button type="button" className="sidebar-link" key={item.label}>
                                        <Icon size={18}/>
                                        <span>{item.label}</span>
                                    </button>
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