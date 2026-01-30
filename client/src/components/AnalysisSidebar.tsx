import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useAnalysis } from "@/hooks/use-analysis";
import { Loader2, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

interface AnalysisSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AnalysisSidebar({ open, onOpenChange }: AnalysisSidebarProps) {
  const { data: analysisItems, isLoading } = useAnalysis();

  // Sort items by order
  const sortedItems = analysisItems?.sort((a, b) => a.order - b.order);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[90vw] sm:w-[540px] overflow-hidden flex flex-col p-0 border-l border-border/50 shadow-2xl">
        <div className="h-full flex flex-col bg-white/80 backdrop-blur-xl">
          <SheetHeader className="p-6 pb-2 border-b border-border/40">
            <SheetTitle className="font-serif text-2xl font-normal text-foreground">
              Análise Literária
            </SheetTitle>
            <SheetDescription className="text-muted-foreground font-sans">
              Exploração detalhada da primeira estrofe e temas fundamentais.
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-8 pb-10">
              {/* Video Section */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <PlayCircle className="w-4 h-4" />
                  Recitação
                </h3>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-neutral-100 border border-border shadow-inner relative group">
                  {/* Placeholder for video - in production this would be a real source */}
                  <video 
                    controls 
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1000&auto=format&fit=crop"
                  >
                    <source src="/assets/recitation.mp4" type="video/mp4" />
                    Seu navegador não suporta a reprodução de vídeo.
                  </video>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/20 p-4 rounded-full backdrop-blur-sm">
                      <PlayCircle className="w-12 h-12 text-white/90" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic">
                  *Vídeo demonstrativo da recitação da primeira estrofe.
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
