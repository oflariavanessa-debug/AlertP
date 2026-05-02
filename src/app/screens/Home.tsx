import { motion } from "motion/react";
import { ShieldAlert, CheckCircle2, ChevronRight, Search, Bell, Sun } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../utils/cn";

export function HomeScreen() {
  return (
    <div className="flex flex-col min-h-full bg-gray-50/50">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-gray-50/80 backdrop-blur-xl flex justify-between items-center sticky top-0 z-20 border-b border-gray-200/50">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-tr from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30 border border-white/20">
            <Sun className="text-white" size={22} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight leading-tight">AlertoPinoy</h1>
            <p className="text-[11px] text-emerald-600 font-semibold uppercase tracking-wider">Digital Safety</p>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center relative shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      <main className="px-6 py-6 space-y-8">
        
        {/* Welcome & Safety Score */}
        <section>
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">Kumusta, Juan!</h2>
            <p className="text-gray-500 text-sm font-medium">Let's keep your digital world safe today.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-800 rounded-[32px] p-7 text-white shadow-xl shadow-emerald-500/20 relative overflow-hidden border border-emerald-400/30"
          >
            {/* Decorative background circle */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/20 rounded-full blur-3xl mix-blend-overlay"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl"></div>
            
            <div className="flex justify-between items-center relative z-10">
              <div className="space-y-1">
                <p className="text-emerald-50 text-xs font-semibold uppercase tracking-wider mb-2 opacity-90">Safety Score</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tighter">85</span>
                  <span className="text-emerald-100/80 text-base font-medium">/100</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full mt-3 border border-white/10">
                  <CheckCircle2 size={12} className="text-emerald-200" />
                  <span className="text-xs text-emerald-50 font-medium">Good standing</span>
                </div>
              </div>
              
              {/* Circular Progress */}
              <div className="relative w-24 h-24 drop-shadow-xl">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/10"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 0.85 }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    className="text-emerald-100"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray="100, 100"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                    <ShieldAlert size={24} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Quick Actions Grid */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Quick Tools</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ActionCard 
              to="/scanner" 
              icon={Search} 
              title="Scam Scanner" 
              desc="Check texts & links"
              color="bg-blue-50/50 text-blue-600 border-blue-100/50"
              iconBg="bg-blue-100/50"
            />
            <ActionCard 
              to="/verify" 
              icon={CheckCircle2} 
              title="Fake News" 
              desc="Verify articles"
              color="bg-amber-50/50 text-amber-600 border-amber-100/50"
              iconBg="bg-amber-100/50"
            />
          </div>
        </section>

        {/* Recent Alerts */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Latest Alerts</h3>
            <button className="text-emerald-600 text-sm font-semibold hover:text-emerald-700 transition-colors">View All</button>
          </div>
          
          <div className="space-y-3">
            {[
              { title: "New GCash Phishing SMS", time: "2 hours ago", type: "high" },
              { title: "Fake Job Offers on FB", time: "5 hours ago", type: "medium" }
            ].map((alert, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100/80 flex items-center gap-4 shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer group">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                  alert.type === 'high' ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500"
                )}>
                  <ShieldAlert size={20} strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">{alert.title}</h4>
                  <p className="text-[11px] font-medium text-gray-400 mt-1 uppercase tracking-wider">{alert.time}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  <ChevronRight size={18} className="text-gray-400 group-hover:text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

function ActionCard({ to, icon: Icon, title, desc, color, iconBg }: { to: string, icon: any, title: string, desc: string, color: string, iconBg: string }) {
  return (
    <Link to={to} className={cn("bg-white p-5 rounded-[24px] border shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-start gap-4 group", color)}>
      <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mb-1 transition-transform group-hover:scale-110", iconBg)}>
        <Icon size={22} strokeWidth={2.5} />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 tracking-tight">{title}</h4>
        <p className="text-xs font-medium text-gray-500 mt-1 leading-relaxed">{desc}</p>
      </div>
    </Link>
  );
}
