import { useState } from "react";
import { motion } from "framer-motion";
import { AnalysisSidebar } from "@/components/AnalysisSidebar";
import { Button } from "@/components/ui/button";
import { MousePointerClick, Info } from "lucide-react";

export default function Home() {
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-foreground relative selection:bg-yellow-100 selection:text-yellow-900">
      {/* Decorative floral background element - minimalistic */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-yellow-500 via-transparent to-transparent" />
      
      {/* Navbar / Header */}
      <header className="fixed top-0 w-full z-10 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif font-bold text-lg tracking-tight text-foreground/80">
            Alberto Caeiro
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-primary gap-2"
            onClick={() => setIsAnalysisOpen(true)}
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">Sobre a Obra</span>
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-16"
        >
          {/* Title Section */}
          <div className="text-center space-y-4 mb-20">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-foreground leading-tight tracking-tight">
              O Guardador de Rebanhos
            </h1>
            <p className="text-lg text-muted-foreground font-light italic font-serif">
              Poema II
            </p>
          </div>

          {/* Poem Content */}
          <div className="space-y-16 font-serif text-lg sm:text-xl leading-loose text-foreground/80">
            
            {/* Interactive Stanza 1 */}
            <div className="relative group">
              <div 
                onClick={() => setIsAnalysisOpen(true)}
                className="stanza-interactive group relative"
              >
                {/* Visual hint for interactivity */}
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden xl:flex items-center gap-2 text-primary/60 text-sm font-sans">
                  <MousePointerClick className="w-4 h-4" />
                  <span>Analisar</span>
                </div>
                
                <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 xl:hidden">
                  <MousePointerClick className="w-5 h-5 text-yellow-500" />
                </div>

                <p>
                  O meu olhar é nítido como um girassol.<br/>
                  Tenho o costume de andar pelas estradas<br/>
                  Olhando para a direita e para a esquerda,<br/>
                  E de vez em quando olhando para trás...<br/>
                  E o que vejo a cada momento<br/>
                  É aquilo que nunca antes eu tinha visto,<br/>
                  E eu sei dar por isso muito bem...<br/>
                  Sei ter o pasmo essencial<br/>
                  Que tem uma criança se, ao nascer,<br/>
                  Reparasse que nascera deveras...<br/>
                  Sinto-me nascido a cada momento<br/>
                  Para a eterna novidade do Mundo...
                </p>
              </div>
              <p className="mt-2 text-xs text-center text-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-sans tracking-wide">
                (Clique para ver a análise)
              </p>
            </div>

            {/* Stanza 2 */}
            <p className="opacity-80 hover:opacity-100 transition-opacity duration-500">
              Creio no mundo como num malmequer,<br/>
              Porque o vejo. Mas não penso nele<br/>
              Porque pensar é não compreender...<br/>
              O Mundo não se fez para pensarmos nele<br/>
              (Pensar é estar doente dos olhos)<br/>
              Mas para olharmos para ele e estarmos de acordo...
            </p>

            {/* Stanza 3 */}
            <p className="opacity-80 hover:opacity-100 transition-opacity duration-500">
              Eu não tenho filosofia: tenho sentidos...<br/>
              Se falo na Natureza não é porque saiba o que ela é,<br/>
              Mas porque a amo, e amo-a por isso,<br/>
              Porque quem ama nunca sabe o que ama<br/>
              Nem sabe porque ama, nem o que é amar...
            </p>

            {/* Stanza 4 */}
            <p className="opacity-80 hover:opacity-100 transition-opacity duration-500">
              Amar é a eterna inocência,<br/>
              E a única inocência é não pensar...
            </p>

          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40 mt-12 bg-white/50">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-4">
          <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <span className="font-serif text-2xl text-primary">🌻</span>
          </div>
          <p className="text-sm text-muted-foreground font-sans">
            "Pensar é estar doente dos olhos"
          </p>
          <p className="text-xs text-muted-foreground/50 font-sans uppercase tracking-widest">
            Alberto Caeiro · Heterónimo de Fernando Pessoa
          </p>
        </div>
      </footer>

      {/* Analysis Panel */}
      <AnalysisSidebar 
        open={isAnalysisOpen} 
        onOpenChange={setIsAnalysisOpen} 
      />
    </div>
  );
}
