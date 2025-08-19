import { cn } from "@/lib/utils";

interface AnswerNoteProps {
  answer: string;
  author?: string;
  timestamp: Date;
  className?: string;
}

const AnswerNote = ({ answer, author = "Anonymous", timestamp, className }: AnswerNoteProps) => {
  const noteColors = [
    "bg-yellow-100 border-yellow-200",
    "bg-pink-100 border-pink-200", 
    "bg-blue-100 border-blue-200",
    "bg-green-100 border-green-200",
    "bg-purple-100 border-purple-200"
  ];
  
  const randomColor = noteColors[Math.floor(Math.random() * noteColors.length)];

  return (
    <div className={cn(
      "p-4 rounded-lg border-2 shadow-sm hover:shadow-md transition-shadow duration-200",
      "transform hover:-translate-y-1 cursor-pointer",
      "min-h-[120px] max-w-[280px] relative",
      randomColor,
      className
    )}>
      {/* Sticky note effect */}
      <div className="absolute top-0 left-4 w-8 h-6 bg-yellow-200 opacity-60 rounded-b-sm"></div>
      
      <div className="pt-2">
        <p className="text-foreground text-sm leading-relaxed mb-3 font-medium">
          {answer}
        </p>
        
        <div className="flex justify-between items-end text-xs text-muted-foreground">
          <span className="font-medium">- {author}</span>
          <span>{timestamp.toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default AnswerNote;