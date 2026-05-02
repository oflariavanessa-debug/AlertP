import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScanText, Link as LinkIcon, Image as ImageIcon, ShieldAlert, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../utils/cn";

export function ScannerScreen() {
  const [activeTab, setActiveTab] = useState<"text" | "link" | "image">("text");
  const [inputValue, setInputValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<"idle" | "safe" | "warning" | "danger">("idle");

  const handleScan = () => {
    if (!inputValue.trim() && activeTab !== "image") return;
    setIsScanning(true);
    setResult("idle");
    
    // Mock scan delay
    setTimeout(() => {
      setIsScanning(false);
      // Mock logic based on length just to show different states
      if (inputValue.toLowerCase().includes("win") || inputValue.toLowerCase().includes("free")) {
        setResult("danger");
      } else if (inputValue.length > 0 && inputValue.length < 20) {
        setResult("safe");
      } else {
        setResult("warning");
      }
    }, 2500);
  };

  return (
    <div className="flex flex-col min-h-full bg-gray-50/50">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-gray-50/80 backdrop-blur-xl z-20 border-b border-gray-200/50">
        <div className="flex items-center gap-3">
          <Link to="/" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Scam Scanner</h1>
        </div>
      </header>

      <main className="px-6 py-6 flex-1 flex flex-col">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gray-500 mb-6 text-sm font-medium leading-relaxed">
          Paste a suspicious message, link, or upload an image. We'll check if it's safe.
        </motion.p>

        {/* Tabs */}
        <div className="flex bg-gray-200/60 p-1.5 rounded-full mb-6 relative shadow-inner">
          <TabButton active={activeTab === "text"} onClick={() => { setActiveTab("text"); setResult("idle"); }} icon={ScanText} label="Text" />
          <TabButton active={activeTab === "link"} onClick={() => { setActiveTab("link"); setResult("idle"); }} icon={LinkIcon} label="Link" />
          <TabButton active={activeTab === "image"} onClick={() => { setActiveTab("image"); setResult("idle"); }} icon={ImageIcon} label="Image" />
        </div>

        {/* Input Area */}
        <div className="flex-1 flex flex-col relative">
          <AnimatePresence mode="wait">
            {activeTab === "text" && (
              <motion.div
                key="text"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="relative group"
              >
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Paste the SMS or message here..."
                  className="w-full h-56 p-6 bg-white border border-gray-100 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 rounded-[24px] outline-none resize-none transition-all placeholder:text-gray-400 text-gray-800 shadow-sm"
                />
              </motion.div>
            )}
            {activeTab === "link" && (
              <motion.div
                key="link"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
              >
                <input
                  type="url"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full p-6 bg-white border border-gray-100 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 rounded-full outline-none transition-all placeholder:text-gray-400 text-gray-800 shadow-sm"
                />
              </motion.div>
            )}
            {activeTab === "image" && (
              <motion.div
                key="image"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="w-full h-56 bg-white border-2 border-dashed border-gray-200 hover:border-emerald-400 focus:border-emerald-500 rounded-[32px] flex flex-col items-center justify-center text-gray-400 cursor-pointer transition-colors shadow-sm relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-emerald-50/0 group-hover:bg-emerald-50/50 transition-colors"></div>
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm relative z-10">
                  <ImageIcon size={28} className="text-emerald-500" />
                </div>
                <p className="font-semibold text-gray-600 relative z-10">Tap to upload screenshot</p>
                <p className="text-xs text-gray-400 mt-1 relative z-10">JPG, PNG up to 5MB</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          <button
            onClick={handleScan}
            disabled={(!inputValue && activeTab !== "image") || isScanning}
            className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold text-lg py-4 rounded-full transition-all shadow-xl shadow-emerald-500/20 disabled:shadow-none flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            {isScanning ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="relative flex items-center justify-center"
                >
                  <ScanText size={22} className="relative z-10" />
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 bg-white rounded-full blur-md"
                  ></motion.div>
                </motion.div>
                <span>Suriin (Analyzing...)</span>
              </>
            ) : (
              "Suriin (Analyze)"
            )}
          </button>

          {/* Results Area */}
          <AnimatePresence>
            {result !== "idle" && !isScanning && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                className={cn(
                  "mt-8 p-6 rounded-[24px] flex flex-col items-center text-center shadow-lg relative overflow-hidden",
                  result === "safe" && "bg-emerald-50 shadow-emerald-500/10",
                  result === "warning" && "bg-amber-50 shadow-amber-500/10",
                  result === "danger" && "bg-red-50 shadow-red-500/10"
                )}
              >
                {/* Decorative glow */}
                <div className={cn(
                  "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-50",
                  result === "safe" && "bg-emerald-400",
                  result === "warning" && "bg-amber-400",
                  result === "danger" && "bg-red-400"
                )}></div>

                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center mb-4 relative z-10 bg-white shadow-sm",
                  result === "safe" && "text-emerald-500",
                  result === "warning" && "text-amber-500",
                  result === "danger" && "text-red-500"
                )}>
                  {result === "safe" && <CheckCircle size={32} strokeWidth={2.5} />}
                  {result === "warning" && <AlertTriangle size={32} strokeWidth={2.5} />}
                  {result === "danger" && <ShieldAlert size={32} strokeWidth={2.5} />}
                </div>
                
                <h3 className={cn(
                  "text-xl font-bold mb-2 tracking-tight relative z-10",
                  result === "safe" && "text-emerald-900",
                  result === "warning" && "text-amber-900",
                  result === "danger" && "text-red-900"
                )}>
                  {result === "safe" && "Looks Safe!"}
                  {result === "warning" && "Proceed with Caution"}
                  {result === "danger" && "High Risk Scam Detected!"}
                </h3>
                <p className={cn(
                  "text-sm font-medium relative z-10 leading-relaxed",
                  result === "safe" && "text-emerald-700/80",
                  result === "warning" && "text-amber-700/80",
                  result === "danger" && "text-red-700/80"
                )}>
                  {result === "safe" && "We didn't find any known malicious patterns in this text. Stay alert regardless!"}
                  {result === "warning" && "This message contains unusual requests. Avoid sharing personal information."}
                  {result === "danger" && "This matches known phishing patterns. Do not click any links or reply."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-all duration-300 relative z-10",
        active ? "bg-white text-emerald-700 shadow-sm" : "text-gray-500 hover:text-gray-800"
      )}
    >
      <Icon size={16} strokeWidth={active ? 2.5 : 2} />
      {label}
    </button>
  );
}
