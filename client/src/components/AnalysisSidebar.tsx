import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useAnalysis } from "@/hooks/use-analysis";
import { Loader2, Headphones } from "lucide-react";
import { motion } from "framer-motion";

interface AnalysisSidebarProps {
  stanzaIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AnalysisSidebar({ stanzaIndex, open, onOpenChange }: AnalysisSidebarProps) {
  const { data: analysisItems, isLoading } = useAnalysis(stanzaIndex);

  const sortedItems = Array.isArray(analysisItems)
    ? [...analysisItems].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];

  console.log(`Sidebar for stanzaIndex ${stanzaIndex}:`, sortedItems);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[90vw] sm:w-[540px] overflow-hidden flex flex-col p-0 border-l border-border/50 shadow-2xl">
        <div className="h-full flex flex-col bg-white/80 backdrop-blur-xl">
          <SheetHeader className="p-6 pb-2 border-b border-border/40">
            <SheetTitle className="font-serif text-2xl font-normal text-foreground">
              {stanzaIndex === 10 ? 'Análise: Estrofes 2, 3 e 4 (Manuscrito)' :
                stanzaIndex === 11 ? 'Análise: Estrofe 1 (Manuscrito)' :
                  stanzaIndex !== undefined ? `Análise: ${stanzaIndex + 1}ª Estrofe` :
                    'Análise Literária'}
            </SheetTitle>
            <SheetDescription className="text-muted-foreground font-sans">
              Exploração detalhada dos temas e sensações de Caeiro.
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-8 pb-10">
              {/* Audio Section */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Headphones className="w-4 h-4" />
                  Áudio da Leitura
                </h3>
                <div className="w-full p-4 rounded-xl bg-secondary/30 border border-border flex items-center gap-4">
                  <audio
                    controls
                    key={stanzaIndex}
                    className="w-full"
                    src={stanzaIndex === 11 ? "/audio/audio_1.wav" :
                      stanzaIndex === 10 ? "/audio/audio_234.wav" :
                        `/audio/audio_${(stanzaIndex ?? 0) + 1}.wav`}
                  >
                    Seu navegador não suporta a reprodução de áudio.
                  </audio>
                </div>
                <p className="text-xs text-muted-foreground italic">
                  *Reprodutor de áudio para a leitura expressiva.
                </p>
              </section>

              {/* Analysis Content */}
              <section className="space-y-4">

                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-4 text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-sm">Carregando análise...</p>
                  </div>
                ) : sortedItems?.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">Nenhuma análise disponível para esta estrofe.</p>
                ) : (
                  <div className="space-y-6">
                    {sortedItems?.map((item, index) => {
                      const showHeader = index === 0 || sortedItems[index - 1].questionLabel !== item.questionLabel;

                      return (
                        <div key={item.id} className="space-y-6">
                          {showHeader && (
                            <h3 className="text-sm font-semibold tracking-wider text-muted-foreground border-b border-border/40 pb-2 mt-8 first:mt-0">
                              {item.questionLabel}
                            </h3>
                          )}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="space-y-3"
                          >
                            <h4 className="font-serif font-bold text-primary text-xl whitespace-pre-wrap">
                              {item.questionText}
                            </h4>
                            <div className="text-muted-foreground leading-relaxed text-lg font-serif whitespace-pre-wrap">
                              {item.answerText}
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}

