import { BookOpen, CheckCircle, Lock, Smartphone, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../utils/cn";

export function LearnScreen() {
  const modules = [
    {
      id: 1,
      title: "Spotting Fake News",
      desc: "Learn how to verify info on social media.",
      icon: Globe,
      color: "bg-blue-100 text-blue-600",
      progress: 100,
    },
    {
      id: 2,
      title: "Protecting Your GCash",
      desc: "Avoid common mobile wallet scams.",
      icon: Smartphone,
      color: "bg-emerald-100 text-emerald-600",
      progress: 40,
    },
    {
      id: 3,
      title: "Strong Passwords 101",
      desc: "Create simple but unhackable passwords.",
      icon: Lock,
      color: "bg-purple-100 text-purple-600",
      progress: 0,
    }
  ];

  return (
    <div className="flex flex-col min-h-full bg-gray-50">
      <header className="px-6 pt-12 pb-6 bg-white sticky top-0 z-10 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Mga Aralin</h1>
        <p className="text-gray-500 text-sm mt-1">Digital Literacy & Safety</p>
      </header>

      <main className="px-6 py-6 space-y-6">
        
        {/* Featured Module */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-20">
            <BookOpen size={100} />
          </div>
          <div className="relative z-10">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Start Here</span>
            <h2 className="text-2xl font-bold mt-4 mb-2">Digital Safety for Beginners</h2>
            <p className="text-emerald-50 text-sm mb-6 max-w-[80%]">The essential guide to staying safe online for every Filipino.</p>
            <button className="bg-white text-emerald-700 font-bold py-2.5 px-6 rounded-xl shadow-sm flex items-center gap-2 hover:bg-emerald-50 transition-colors">
              Play Lesson <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Module List */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Your Courses</h3>
          <div className="space-y-4">
            {modules.map((mod) => (
              <div key={mod.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex gap-4 items-center">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", mod.color)}>
                  <mod.icon size={28} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{mod.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{mod.desc}</p>
                  
                  {/* Progress Bar */}
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full" 
                        style={{ width: `${mod.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 w-8">{mod.progress}%</span>
                  </div>
                </div>
                
                {mod.progress === 100 && (
                  <CheckCircle size={24} className="text-emerald-500" />
                )}
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
