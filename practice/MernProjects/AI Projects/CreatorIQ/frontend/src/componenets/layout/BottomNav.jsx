import { LayoutDashboard, PlaySquare,ChartNoAxesCombined,Sparkles,UserRound,} from "lucide-react";


const BottomNav = () => {
     const navigation = [
        { label: "Home", icon: LayoutDashboard },
        { label: "YouTube", icon: PlaySquare },
        { label: "Analytics", icon: ChartNoAxesCombined },
        { label: "AI Studio", icon: Sparkles },
        { label: "Profile", icon: UserRound },
    ];
  return (
    <nav className="bottom-nav">
      {navigation.map((item, index) => {
        const Icon = item.icon;

        return (
          <button
            type="button"
            className={`bottom-nav-item ${index === 0 ? "active" : ""}`}
            key={item.label}
          >
            <Icon size={21} strokeWidth={2} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  )
}

export default BottomNav