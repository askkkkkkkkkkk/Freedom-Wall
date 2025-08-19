import { cn } from "@/lib/utils";

interface PhilippineFlagProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const PhilippineFlag = ({ className, size = "md" }: PhilippineFlagProps) => {
  const sizeClasses = {
    sm: "w-16 h-12",
    md: "w-24 h-18", 
    lg: "w-32 h-24"
  };

  return (
    <div className={cn("relative", sizeClasses[size], className)}>
      {/* Flag pole */}
      <div className="absolute -left-1 top-0 w-1 h-full bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm"></div>
      
      {/* Flag with waving animation */}
      <div className="relative w-full h-full overflow-hidden rounded-sm shadow-lg animate-pulse">
        {/* Blue field */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
          {/* Sun */}
          <div className="w-3 h-3 bg-yellow-400 rounded-full relative animate-spin" style={{ animationDuration: '8s' }}>
            {/* Sun rays */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-1 bg-yellow-400"
                  style={{
                    left: '50%',
                    top: '-2px',
                    transformOrigin: 'bottom center',
                    transform: `translateX(-50%) rotate(${i * 45}deg)`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Red field */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-red-600 to-red-800"></div>
        
        {/* White field */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-gray-100"></div>
        
        {/* Waving effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" 
             style={{ 
               animation: 'wave 3s ease-in-out infinite',
               background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)'
             }}></div>
      </div>
      
      <style>{`
        @keyframes wave {
          0%, 100% { transform: skewX(0deg); }
          25% { transform: skewX(2deg); }
          75% { transform: skewX(-2deg); }
        }
      `}</style>
    </div>
  );
};

export default PhilippineFlag;