import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface AnswerFormProps {
  onSubmit: (answer: string, author: string) => void;
}

const AnswerForm = ({ onSubmit }: AnswerFormProps) => {
  const [answer, setAnswer] = useState("");
  const [author, setAuthor] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!answer.trim()) {
      toast({
        title: "Mangyaring magsulat ng sagot",
        description: "Ang inyong sagot ay hindi pwedeng walang laman.",
        variant: "destructive"
      });
      return;
    }

    onSubmit(answer.trim(), author.trim() || "Anonymous");
    setAnswer("");
    setAuthor("");
    
    toast({
      title: "Naipost na ang sagot!",
      description: "Ang inyong karanasan ay naidagdag na sa freedom wall.",
    });
  };

  return (
    <Card className="p-6 bg-card border-2 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="answer" className="block text-sm font-medium text-foreground mb-2">
            Ibahagi ang inyong karanasan:
          </label>
          <Textarea
            id="answer"
            placeholder="Isulat dito ang mga hamon na naranasan ninyo at kung paano ninyo ito nalutas..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="min-h-[120px] resize-none border-2 focus:border-primary"
            maxLength={800}
          />
          <p className="text-xs text-muted-foreground mt-1">
            {answer.length}/800 characters
          </p>
        </div>
        
        <div>
          <label htmlFor="author" className="block text-sm font-medium text-foreground mb-2">
            Pangalan o Grade Level (opsyonal):
          </label>
          <Input
            id="author"
            placeholder="Anonymous"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border-2 focus:border-primary"
            maxLength={50}
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        >
          Ibahagi ang Sagot
        </Button>
      </form>
    </Card>
  );
};

export default AnswerForm;