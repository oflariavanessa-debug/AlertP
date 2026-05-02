import React from "react";
import { Link, useLocation, Outlet } from "react-router";
import { Home, ScanText, FileSearch, BookOpen, ShieldCheck } from "lucide-react";
import { cn } from "../utils/cn";

export function MobileLayout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/scanner", icon: ScanText, label: "Scan" },
    { path: "/chat", icon: ShieldCheck, label: "AI Help" },
    { path: "/learn", icon: BookOpen, label: "Learn" },
  ];

  return (
    <div className="flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-gray-50 min-h-screen flex flex-col relative shadow-[0_0_40px_-10px_rgba(0,0,0,0.1)] overflow-hidden ring-1 ring-gray-200/50">
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto pb-32 relative">
          <Outlet />
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-6 left-6 right-6">
          <nav className="bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full px-6 py-4 flex justify-between items-center">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex flex-col items-center gap-1.5 transition-all duration-300 w-16 relative",
                    isActive ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"
                  )}
                >
                  <div
                    className={cn(
                      "p-2.5 rounded-full transition-all duration-500",
                      isActive ? "bg-emerald-500 shadow-md shadow-emerald-200 -translate-y-2" : "bg-transparent"
                    )}
                  >
                    <Icon 
                      size={22} 
                      strokeWidth={isActive ? 2.5 : 2} 
                      className={cn(
                        "transition-colors duration-500",
                        isActive ? "text-white" : ""
                      )} 
                    />
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium tracking-wide absolute -bottom-3 transition-all duration-300",
                    isActive ? "opacity-100 font-semibold" : "opacity-0 translate-y-2"
                  )}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
