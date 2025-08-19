import { cn } from "@/lib/utils";

interface FilipinoCharactersProps {
  className?: string;
  type?: "filipiniana" | "barong";
}

const FilipinoCharacters = ({ className, type = "filipiniana" }: FilipinoCharactersProps) => {
  if (type === "filipiniana") {
    return (
      <div className={cn("relative animate-bounce", className)} style={{ animationDuration: '3s' }}>
        {/* Female character in Filipiniana */}
        <div className="w-16 h-24 relative">
          {/* Head */}
          <div className="w-6 h-6 bg-amber-100 rounded-full mx-auto mb-1 relative">
            {/* Hair */}
            <div className="absolute -top-1 -left-1 w-8 h-6 bg-amber-900 rounded-full"></div>
            {/* Face features */}
            <div className="absolute top-2 left-1.5 w-1 h-1 bg-amber-900 rounded-full"></div>
            <div className="absolute top-2 right-1.5 w-1 h-1 bg-amber-900 rounded-full"></div>
            <div className="absolute top-3 left-2 w-2 h-0.5 bg-red-400 rounded-full"></div>
          </div>
          
          {/* Body in Filipiniana dress */}
          <div className="relative">
            {/* Dress top (white) */}
            <div className="w-8 h-4 bg-white mx-auto rounded-t-lg border-2 border-blue-300 relative">
              {/* Embroidery details */}
              <div className="absolute inset-1 border border-blue-200 rounded"></div>
            </div>
            
            {/* Dress skirt (colorful) */}
            <div className="w-12 h-8 bg-gradient-to-b from-red-400 to-red-600 mx-auto rounded-b-full relative">
              {/* Skirt patterns */}
              <div className="absolute top-1 left-2 w-8 h-1 bg-yellow-300 rounded"></div>
              <div className="absolute top-3 left-1 w-10 h-1 bg-blue-300 rounded"></div>
              <div className="absolute bottom-2 left-3 w-6 h-1 bg-green-300 rounded"></div>
            </div>
            
            {/* Arms */}
            <div className="absolute top-1 -left-2 w-3 h-6 bg-white rounded-full rotate-12"></div>
            <div className="absolute top-1 -right-2 w-3 h-6 bg-white rounded-full -rotate-12"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative animate-bounce", className)} style={{ animationDuration: '3.5s' }}>
      {/* Male character in Barong */}
      <div className="w-16 h-24 relative">
        {/* Head */}
        <div className="w-6 h-6 bg-amber-100 rounded-full mx-auto mb-1 relative">
          {/* Hair */}
          <div className="absolute -top-1 -left-0.5 w-7 h-5 bg-amber-900 rounded-full"></div>
          {/* Face features */}
          <div className="absolute top-2 left-1.5 w-1 h-1 bg-amber-900 rounded-full"></div>
          <div className="absolute top-2 right-1.5 w-1 h-1 bg-amber-900 rounded-full"></div>
          <div className="absolute top-3 left-2 w-2 h-0.5 bg-red-400 rounded-full"></div>
        </div>
        
        {/* Body in Barong Tagalog */}
        <div className="relative">
          {/* Barong shirt (cream/white) */}
          <div className="w-10 h-10 bg-gradient-to-b from-orange-50 to-white mx-auto rounded-lg border border-orange-200 relative">
            {/* Embroidered front panel */}
            <div className="absolute inset-2 border border-orange-300 rounded bg-gradient-to-b from-white to-orange-50">
              {/* Embroidery lines */}
              <div className="absolute top-1 left-1 w-4 h-0.5 bg-orange-400 rounded"></div>
              <div className="absolute top-2 left-0.5 w-5 h-0.5 bg-orange-400 rounded"></div>
              <div className="absolute top-3 left-1 w-4 h-0.5 bg-orange-400 rounded"></div>
              <div className="absolute bottom-2 left-1 w-4 h-0.5 bg-orange-400 rounded"></div>
            </div>
            
            {/* Collar */}
            <div className="absolute -top-1 left-2 w-6 h-2 border-2 border-white rounded-t-lg bg-white"></div>
          </div>
          
          {/* Dark pants */}
          <div className="w-8 h-6 bg-gradient-to-b from-gray-800 to-gray-900 mx-auto"></div>
          
          {/* Arms */}
          <div className="absolute top-2 -left-2 w-3 h-8 bg-gradient-to-b from-orange-50 to-white rounded-full rotate-12"></div>
          <div className="absolute top-2 -right-2 w-3 h-8 bg-gradient-to-b from-orange-50 to-white rounded-full -rotate-12"></div>
        </div>
      </div>
    </div>
  );
};

export default FilipinoCharacters;