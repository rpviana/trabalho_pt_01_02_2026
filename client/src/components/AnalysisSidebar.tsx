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

  const sortedItems = analysisItems?.sort((a, b) => a.order - b.order);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[90vw] sm:w-[540px] overflow-hidden flex flex-col p-0 border-l border-border/50 shadow-2xl">
        <div className="h-full flex flex-col bg-white/80 backdrop-blur-xl">
          <SheetHeader className="p-6 pb-2 border-b border-border/40">
            <SheetTitle className="font-serif text-2xl font-normal text-foreground">
              {stanzaIndex !== undefined ? `Análise: ${stanzaIndex + 1}ª Estrofe` : 'Análise Literária'}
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
                    className="w-full"
                    src={`/audio/stanza-${stanzaIndex}.mp3`}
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
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Interpretação
                </h3>

                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-4 text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-sm">Carregando análise...</p>
                  </div>
                ) : sortedItems?.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">Nenhuma análise disponível para esta estrofe.</p>
                ) : (
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {sortedItems?.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <AccordionItem 
                          value={`item-${item.id}`} 
                          className="border border-border/60 rounded-lg px-4 bg-secondary/30 data-[state=open]:bg-secondary/50 data-[state=open]:border-primary/20 transition-all duration-300"
                        >
                          <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-start gap-3 text-left">
                              <span className="font-serif font-bold text-primary text-lg leading-none mt-0.5">
                                {item.questionLabel}
                              </span>
                              <span className="font-medium text-foreground/90 text-sm sm:text-base leading-relaxed">
                                {item.questionText}
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pt-2 pb-4 text-muted-foreground leading-relaxed pl-8 border-t border-border/30 mt-2">
                            {item.answerText}
                          </AccordionContent>
                        </AccordionItem>
                      </motion.div>
                    ))}
                  </Accordion>
                )}
              </section>
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}
