import { useState } from "react";
import StarDecoration from "@/components/StarDecoration";
import AnswerNote from "@/components/AnswerNote";
import AnswerForm from "@/components/AnswerForm";
import PhilippineFlag from "@/components/PhilippineFlag";
import FilipinoCharacters from "@/components/FilipinoCharacters";

interface Answer {
  id: string;
  answer: string;
  author: string;
  timestamp: Date;
}

const Index = () => {
  const [answers, setAnswers] = useState<Answer[]>([
    {
      id: "1",
      answer: "Nahirapan kami sa unstable internet connection during online presentations. Nakipag-coordinate kami sa teacher para sa alternative submission at gumamit ng mobile data as backup.",
      author: "Grade 10 Online Student",
      timestamp: new Date(2024, 7, 15)
    },
    {
      id: "2", 
      answer: "Mahirap mag-organize ng group activities sa online class. Gumawa kami ng shared Google Drive at regular video calls para sa coordination.",
      author: "Virtual Student Leader",
      timestamp: new Date(2024, 7, 16)
    },
    {
      id: "3",
      answer: "Kulang sa traditional costumes para sa virtual cultural show. Nag-improvise kami gamit ang mga available materials sa bahay at nag-share ng DIY tips sa grupo.",
      author: "Creative Online Performer",
      timestamp: new Date(2024, 7, 17)
    },
    {
      id: "4",
      answer: "Screen time fatigue sa mahabang online activities. Nag-break kami in between at nag-suggest ng shorter pero mas engaging activities sa mga teacher.",
      author: "Health-Conscious Student",
      timestamp: new Date(2024, 7, 18)
    }
  ]);

  const handleAddAnswer = (answer: string, author: string) => {
    const newAnswer: Answer = {
      id: Date.now().toString(),
      answer,
      author,
      timestamp: new Date()
    };
    setAnswers(prev => [newAnswer, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with stars and flag */}
      <header className="bg-header-red text-primary-foreground py-8 px-4 relative overflow-hidden">
        {/* Animated Philippine Flag */}
        <PhilippineFlag className="absolute top-4 left-4 animate-pulse z-20" size="lg" />
        
        {/* Filipino Characters */}
        <FilipinoCharacters type="filipiniana" className="absolute top-6 right-4 z-20" />
        <FilipinoCharacters type="barong" className="absolute bottom-4 left-32 z-20" />
        
        {/* Star decorations */}
        <StarDecoration className="absolute top-4 left-8 animate-pulse z-10" size="sm" />
        <StarDecoration className="absolute top-2 right-12 animate-pulse delay-500 z-10" size="md" />
        <StarDecoration className="absolute bottom-3 left-20 animate-pulse delay-1000 z-10" size="sm" />
        <StarDecoration className="absolute bottom-4 right-8 animate-pulse delay-700 z-10" size="lg" />
        <StarDecoration className="absolute top-6 left-1/3 animate-pulse delay-300 z-10" size="sm" />
        <StarDecoration className="absolute bottom-2 right-1/4 animate-pulse delay-800 z-10" size="md" />
        
        <div className="max-w-4xl mx-auto text-center relative z-30">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Buwan ng Wika Freedom Wall</h1>
          <p className="text-lg md:text-xl opacity-90 mb-2 animate-fade-in delay-300">
            Mga Karanasan at Hamon sa Online na Pagdiriwang ng Buwan ng Wika
          </p>
          <p className="text-base md:text-lg opacity-80 animate-fade-in delay-500">
            Isang digital na pader ng kalayaan para sa mga estudyante
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Question section */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <StarDecoration className="absolute -top-2 -right-6" size="sm" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Tanong ng Araw:
            </h2>
          </div>
          <div className="bg-card border-2 border-border rounded-lg p-8 shadow-lg max-w-4xl mx-auto animate-scale-in">
            <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed">
              "Ano ang inyong mga hinarap na kahirapan sa pag gawa at pag plano ng Buwan ng Wika sa online classes, at paano ninyo ito nagawa?"
            </p>
            <div className="mt-4 text-sm text-muted-foreground italic">
              <p>Ibahagi ang inyong mga karanasan, hamon, at mga solusyon na natutunan sa virtual na pagdiriwang ng Buwan ng Wika.</p>
            </div>
          </div>
        </div>

        {/* Answer form */}
        <div className="mb-12 max-w-md mx-auto">
          <AnswerForm onSubmit={handleAddAnswer} />
        </div>

        {/* Answers wall */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
              <StarDecoration size="sm" />
              Mga Sagot ng mga Estudyante
              <StarDecoration size="sm" />
            </h3>
            <p className="text-muted-foreground">
              {answers.length} {answers.length === 1 ? 'sagot' : 'mga sagot'} na naihatid
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Mga karanasan at solusyon mula sa aming mga kapwa estudyante
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {answers.map((answer, index) => (
              <AnswerNote
                key={answer.id}
                answer={answer.answer}
                author={answer.author}
                timestamp={answer.timestamp}
                className={`${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0`}
              />
            ))}
          </div>
        </div>

        {/* Decorative animated elements */}
        <div className="fixed pointer-events-none z-10">
          <StarDecoration className="absolute top-1/4 left-4 opacity-20 animate-pulse" size="sm" />
          <StarDecoration className="absolute top-1/2 right-4 opacity-20 animate-pulse delay-1000" size="md" />
          <StarDecoration className="absolute bottom-1/4 left-8 opacity-20 animate-pulse delay-500" size="sm" />
          <FilipinoCharacters type="filipiniana" className="absolute top-1/3 right-8 opacity-30" />
          <FilipinoCharacters type="barong" className="absolute bottom-1/3 left-16 opacity-30" />
        </div>
        
        {/* Floating flag animation */}
        <PhilippineFlag className="fixed bottom-8 right-8 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-20" size="md" />
      </main>
    </div>
  );
};

export default Index;
