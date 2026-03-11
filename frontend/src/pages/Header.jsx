
import React from "react";
import { useNavigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";
import { Zap } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
const brandLogo = "/Modern tech logo on blue background.png";

const Header = () => {
  const navigate = useNavigate();
  const { user, setUser } = useDetails();

  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  const publicLinks = [
    { label: "Features", path: "/#features" },
    { label: "Pricing", path: "/pricing" },
    { label: "About", path: "/#about" },
    { label: "Docs", path: "/docs" },
  ];

  const authLinks = [
    { label: "Pricing", path: "/pricing" },
    { label: "Templates", path: "/campaign/templates" },
    { label: "Campaigns", path: "/campaigns" },
    { label: "Services", path: "/#features" },
    { label: "Profile", path: "/profile" },
    { label: "Docs", path: "/docs" },
  ];

  const navItems = user ? authLinks : publicLinks;

  return (
    <header className="topbar fixed top-0 left-0 right-0 h-16 bg-background border-b border-border flex items-center z-[100] backdrop-blur-md">
      <div className="container max-w-[1200px] mx-auto px-6 w-full flex items-center justify-between">
        {/* Left: Brand */}
        <div
          className="flex items-center cursor-pointer group"
          onClick={() => navigate("/")}
        >
          <div className="p-1 rounded-full bg-gradient-to-br from-primary/40 via-accent/30 to-primary/10 shadow-[0_0_18px_rgba(15,157,142,0.45)] ring-2 ring-primary/30 transition-all group-hover:shadow-[0_0_28px_rgba(15,157,142,0.7)] group-hover:ring-primary/60">
            <img 
              src={brandLogo} 
              alt="Colvo" 
              className="h-11 w-11 object-cover rounded-full" 
            />
          </div>
        </div>

        {/* Center: Dynamic nav */}
        <nav className="nav-main hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <span
              key={item.label}
              onClick={() => {
                if (item.path.startsWith("/#")) {
                  const id = item.path.split("#")[1];
                  const element = document.getElementById(id);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  } else {
                    navigate("/");
                  }
                } else {
                  navigate(item.path);
                }
              }}
              className="nav-link text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {item.label}
            </span>
          ))}
        </nav>

        {/* Right: Auth */}
        <div className="nav-right flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                Hi, {user.name}
              </span>
              <button
                onClick={() => navigate("/profile")}
                className="nav-pill px-5 py-1.5 rounded-full border border-primary/50 text-foreground text-sm font-medium hover:bg-primary/5 transition-all"
              >
                Profile
              </button>
              <button
                onClick={logout}
                className="nav-pill px-5 py-1.5 rounded-full border border-red-500/50 text-red-500 text-sm font-medium hover:bg-red-500/5 transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/login")}
                className="nav-pill px-5 py-1.5 rounded-full border border-primary/50 text-primary text-sm font-medium hover:bg-primary/5 transition-all"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="nav-pill nav-pill-filled px-6 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
              >
                Sign Up
              </button>
            </div>
          )}
          <div className="ml-2 pl-4 border-l border-border">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
