import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ShieldAlert, CheckCircle, AlertTriangle, ArrowLeft, Globe, FileText } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../utils/cn";

export function VerifyScreen() {
  const [activeTab, setActiveTab] = useState<"url" | "text">("url");
  const [inputValue, setInputValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<"idle" | "credible" | "mixed" | "fake">("idle");

  const handleScan = () => {
    if (!inputValue.trim()) return;
    setIsScanning(true);
    setResult("idle");
    
    // Mock verify delay
    setTimeout(() => {
      setIsScanning(false);
      if (inputValue.toLowerCase().includes("chismis") || inputValue.toLowerCase().includes("secret")) {
        setResult("fake");
      } else if (inputValue.length < 20) {
        setResult("mixed");
      } else {
        setResult("credible");
      }
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-full bg-white">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 bg-white z-10 border-b border-gray-100">
        <Link to="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Fake News Checker</h1>
      </header>

      <main className="px-6 py-6 flex-1 flex flex-col">
        <p className="text-gray-600 mb-6 text-sm">
          Paste an article link or text to verify its credibility and check for misinformation.
        </p>

        {/* Tabs */}
        <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-6">
          <TabButton active={activeTab === "url"} onClick={() => setActiveTab("url")} icon={Globe} label="Article URL" />
          <TabButton active={activeTab === "text"} onClick={() => setActiveTab("text")} icon={FileText} label="Article Text" />
        </div>

        {/* Input Area */}
        <div className="flex-1 flex flex-col relative">
          <AnimatePresence mode="wait">
            {activeTab === "url" && (
              <motion.input
                key="url"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                type="url"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="https://news-site.com/article..."
                className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-amber-500 rounded-2xl outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
            )}
            {activeTab === "text" && (
              <motion.textarea
                key="text"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste the news text here..."
                className="w-full h-48 p-5 bg-gray-50 border-2 border-transparent focus:border-amber-500 rounded-3xl outline-none resize-none transition-all placeholder:text-gray-400 text-gray-800"
              />
            )}
          </AnimatePresence>

          {/* Action Button */}
          <button
            onClick={handleScan}
            disabled={!inputValue || isScanning}
            className="w-full mt-6 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:text-gray-500 text-white font-bold text-lg py-4 rounded-2xl transition-all shadow-lg shadow-amber-200 disabled:shadow-none flex items-center justify-center gap-2"
          >
            {isScanning ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Search size={24} />
                </motion.div>
                Checking Sources...
              </>
            ) : (
              "I-Verify (Check)"
            )}
          </button>

          {/* Results Area */}
          <AnimatePresence>
            {result !== "idle" && !isScanning && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "mt-8 p-6 rounded-3xl border-2 flex flex-col items-center text-center",
                  result === "credible" && "bg-emerald-50 border-emerald-200 text-emerald-800",
                  result === "mixed" && "bg-amber-50 border-amber-200 text-amber-800",
                  result === "fake" && "bg-red-50 border-red-200 text-red-800"
                )}
              >
                {result === "credible" && <CheckCircle size={48} className="text-emerald-500 mb-3" />}
                {result === "mixed" && <AlertTriangle size={48} className="text-amber-500 mb-3" />}
                {result === "fake" && <ShieldAlert size={48} className="text-red-500 mb-3" />}
                
                <h3 className="text-xl font-bold mb-2">
                  {result === "credible" && "Highly Credible"}
                  {result === "mixed" && "Needs Verification"}
                  {result === "fake" && "Likely Fake News"}
                </h3>
                <p className="text-sm opacity-90">
                  {result === "credible" && "This information matches reputable news sources."}
                  {result === "mixed" && "We found conflicting reports. Read multiple sources before believing."}
                  {result === "fake" && "This content has been flagged by fact-checkers as false or misleading."}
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
        "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all",
        active ? "bg-white text-amber-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
      )}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}
