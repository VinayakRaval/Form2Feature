import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  useState
} from "react";

// Modern vector SVG icons
import { 
  LayoutDashboard, 
  CloudSun, 
  Wheat, 
  Store, 
  Bug, 
  User, 
  Cpu, 
  LogOut
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);

  // Logout Function
  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/", { replace: true });
    window.location.reload();
  };

  // Unified Menu Items - AI Farming System behaves exactly like Dashboard/Weather
  const menuItems = [
    {
      path: "/dashboard",
      icon: LayoutDashboard,
      label: "Dashboard"
    },
    {
      path: "/weather",
      icon: CloudSun,
      label: "Weather"
    },
    {
      path: "/crop-prices",
      icon: Wheat,
      label: "Crop Prices"
    },
    {
      path: "/mandis",
      icon: Store,
      label: "Mandis"
    },
    {
      path: "/ai",
      icon: Cpu,
      label: "AI Farming System"
    },
    {
      path: "/disease",
      icon: Bug,
      label: "Disease"
    },
    {
      path: "/profile",
      icon: User,
      label: "Profile"
    }
  ];

  return (
    <>
      {/* MOBILE NAVBAR (Stays on top for small viewports) */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-green-950 via-green-900 to-green-800 text-white px-5 py-4 flex items-center justify-between shadow-xl border-b border-white/5">
        <div className="flex items-center gap-2">
          <Wheat className="w-6 h-6 text-amber-400" />
          <h1 className="text-xl font-black tracking-tight">Farm2Feature</h1>
        </div>
        
        {/* CUSTOM ANIMATED 3-LINES HAMBURGER BUTTON */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-white focus:outline-none w-10 h-10 flex flex-col justify-center items-center gap-1.5 p-1 hover:bg-white/10 rounded-xl transition-colors"
          aria-label="Toggle Menu"
        >
          {/* Top Line */}
          <div className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
            mobileMenu ? "rotate-45 translate-y-2" : ""
          }`} />
          {/* Middle Line */}
          <div className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
            mobileMenu ? "opacity-0" : ""
          }`} />
          {/* Bottom Line */}
          <div className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
            mobileMenu ? "-rotate-45 -translate-y-2" : ""
          }`} />
        </button>
      </div>

      {/* MOBILE OVERLAY DROPDOWN */}
      {mobileMenu && (
        <div className="lg:hidden fixed top-[68px] left-0 right-0 bg-gradient-to-b from-green-900 to-green-950 text-white z-40 p-5 rounded-b-[32px] shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto border-b border-white/10">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenu(false)}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all border ${
                    isActive
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 border-amber-300 font-bold shadow-lg"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? "text-green-950" : "text-amber-400"}`} />
                  <span className="font-semibold text-base">{item.label}</span>
                </Link>
              );
            })}

            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-2xl font-bold text-base shadow-lg mt-4 flex items-center justify-center gap-2 transition-all"
            >
              <LogOut className="w-5 h-5" /> 
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <div className="hidden lg:flex fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-green-950 via-green-900 to-green-800 text-white rounded-r-[40px] shadow-2xl flex-col justify-between z-40 overflow-hidden">
        
        {/* TOP COMPONENT */}
        <div className="p-5 flex flex-col min-h-0 flex-1">
          {/* PLATFORM BRANDING */}
          <div className="mb-8 flex items-start gap-3 px-2 flex-shrink-0">
            <Wheat className="w-8 h-8 text-amber-400 mt-1 flex-shrink-0" />
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none">
                Farm2Feature
              </h1>
              <p className="text-green-200 text-xs mt-1 font-medium tracking-wide uppercase">
                Smart Ag Platform
              </p>
            </div>
          </div>

          {/* DYNAMIC SCROLL CONTAINER WITH HIDDEN SCROLLBARS */}
          <div 
            className="space-y-3 overflow-y-auto pr-1 flex-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const IconComponent = item.icon;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 border ${
                    isActive
                      // Active button stays full width (Visually moves forward by 2cm)
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 border-amber-300 font-bold shadow-2xl scale-105 mx-0"
                      // Inactive buttons contract inwards to give the forward impression
                      : "bg-white/5 border-white/5 text-white hover:bg-white/15 ml-6 mr-2"
                  }`}
                >
                  <IconComponent className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-green-950" : "text-green-300"}`} />
                  <span className="font-semibold text-base whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* BOTTOM AREA */}
        <div className="p-5 border-t border-white/10 bg-black/20 backdrop-blur-xl rounded-br-[40px] flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 transition-colors duration-200 py-3.5 rounded-2xl font-bold text-sm shadow-md flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

      </div>
    </>
  );
}

export default Sidebar;