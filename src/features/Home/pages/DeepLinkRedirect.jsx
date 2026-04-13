import { useEffect, useState } from "react";

const STORES = {
  user: {
    playStore: "https://play.google.com/store/apps/details?id=com.felbo.user",
    appStore: "https://apps.apple.com/app/id6740392756",
    package: "com.felbo.user",
  },
};

export default function ShopLinkRedirect() {
  const cfg = STORES.user;

  const [status, setStatus] = useState("Checking your device...");
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || window.opera;

    const isAndroid = /android/i.test(ua);
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

    setStatus("Detecting device...");

    if (isIOS) {
      setStatus("Redirecting to App Store...");
      window.location.replace(cfg.appStore);
    } 
    else if (isAndroid) {
      setStatus("Opening app...");

      const path = window.location.pathname;

      const intentUrl = `intent://${window.location.host}${path}#Intent;scheme=https;package=${cfg.package};S.browser_fallback_url=${encodeURIComponent(
        cfg.playStore
      )};end`;

      window.location.replace(intentUrl);

      // ✅ FIX: Proper fallback to Play Store
      const timer = setTimeout(() => {
        setStatus("App not found. Redirecting to Play Store...");
        window.location.replace(cfg.playStore); // 🔥 important fix
      }, 2000);

      return () => clearTimeout(timer);
    } 
    else {
      // ✅ FIX: Desktop fallback
      setStatus("Redirecting to website...");
      
      setTimeout(() => {
        window.location.replace("/"); // redirect to home
      }, 1500);

      setShowButtons(true);
    }
  }, [cfg]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#000000] to-[#083F3F] text-white px-6">
      
      <div className="max-w-md w-full text-center space-y-6">
        
        <h1 className="text-3xl font-semibold tracking-wide">
          FELBO
        </h1>

        <p className="text-gray-300 animate-pulse">
          {status}
        </p>

        <div className="flex justify-center">
          <div className="w-10 h-10 border-4 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
        </div>

        {showButtons && (
          <div className="space-y-4 pt-4">
            
            <a
              href={cfg.playStore}
              className="block w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 transition font-medium"
            >
              Open in Play Store
            </a>

            <a
              href={cfg.appStore}
              className="block w-full py-3 rounded-xl border border-white/20 hover:border-teal-400 transition"
            >
              Open in App Store
            </a>

          </div>
        )}

      </div>
    </div>
  );
}