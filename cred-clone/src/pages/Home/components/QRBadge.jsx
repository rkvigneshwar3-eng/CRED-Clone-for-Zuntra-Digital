export default function QRBadge() {
  return (
    <div className="fixed bottom-6 right-6 z-50 hidden lg:flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-all cursor-pointer">
      <div className="w-16 h-16 bg-white rounded p-1">
        <div className="w-full h-full bg-black/90 rounded-sm flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-12 h-12">
            <rect x="5" y="5" width="25" height="25" fill="white" rx="2"/>
            <rect x="70" y="5" width="25" height="25" fill="white" rx="2"/>
            <rect x="5" y="70" width="25" height="25" fill="white" rx="2"/>
            <rect x="10" y="10" width="15" height="15" fill="black" rx="1"/>
            <rect x="75" y="10" width="15" height="15" fill="black" rx="1"/>
            <rect x="10" y="75" width="15" height="15" fill="black" rx="1"/>
            <rect x="13" y="13" width="9" height="9" fill="white" rx="1"/>
            <rect x="78" y="13" width="9" height="9" fill="white" rx="1"/>
            <rect x="13" y="78" width="9" height="9" fill="white" rx="1"/>
            <rect x="35" y="5" width="5" height="5" fill="white"/>
            <rect x="45" y="5" width="5" height="5" fill="white"/>
            <rect x="55" y="5" width="5" height="5" fill="white"/>
            <rect x="35" y="15" width="5" height="5" fill="white"/>
            <rect x="45" y="15" width="5" height="5" fill="white"/>
            <rect x="35" y="25" width="5" height="5" fill="white"/>
            <rect x="55" y="25" width="5" height="5" fill="white"/>
            <rect x="5" y="35" width="5" height="5" fill="white"/>
            <rect x="15" y="35" width="5" height="5" fill="white"/>
            <rect x="25" y="45" width="5" height="5" fill="white"/>
            <rect x="35" y="35" width="5" height="5" fill="white"/>
            <rect x="45" y="35" width="5" height="5" fill="white"/>
            <rect x="55" y="35" width="5" height="5" fill="white"/>
            <rect x="65" y="35" width="5" height="5" fill="white"/>
            <rect x="75" y="35" width="5" height="5" fill="white"/>
            <rect x="85" y="35" width="5" height="5" fill="white"/>
            <rect x="5" y="45" width="5" height="5" fill="white"/>
            <rect x="35" y="45" width="5" height="5" fill="white"/>
            <rect x="45" y="45" width="5" height="5" fill="white"/>
            <rect x="55" y="45" width="5" height="5" fill="white"/>
            <rect x="85" y="45" width="5" height="5" fill="white"/>
            <rect x="5" y="55" width="5" height="5" fill="white"/>
            <rect x="15" y="55" width="5" height="5" fill="white"/>
            <rect x="35" y="55" width="5" height="5" fill="white"/>
            <rect x="55" y="55" width="5" height="5" fill="white"/>
            <rect x="65" y="55" width="5" height="5" fill="white"/>
            <rect x="75" y="55" width="5" height="5" fill="white"/>
            <rect x="35" y="65" width="5" height="5" fill="white"/>
            <rect x="45" y="65" width="5" height="5" fill="white"/>
            <rect x="55" y="65" width="5" height="5" fill="white"/>
            <rect x="65" y="65" width="5" height="5" fill="white"/>
            <rect x="75" y="65" width="5" height="5" fill="white"/>
            <rect x="85" y="65" width="5" height="5" fill="white"/>
            <rect x="35" y="75" width="5" height="5" fill="white"/>
            <rect x="55" y="75" width="5" height="5" fill="white"/>
            <rect x="75" y="75" width="5" height="5" fill="white"/>
            <rect x="85" y="75" width="5" height="5" fill="white"/>
            <rect x="45" y="85" width="5" height="5" fill="white"/>
            <rect x="55" y="85" width="5" height="5" fill="white"/>
            <rect x="65" y="85" width="5" height="5" fill="white"/>
            <rect x="85" y="85" width="5" height="5" fill="white"/>
          </svg>
        </div>
      </div>
      <div className="text-white text-sm">
        <div>download</div>
        <div className="font-semibold">CRED</div>
      </div>
    </div>
  )
}
