import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnalysisSidebar } from "@/components/AnalysisSidebar";
import { MousePointerClick, Info, Ruler } from "lucide-react";
import { AnimatePresence } from "framer-motion";

const RHYME_COLORS: Record<string, string> = {
  A: "#E63946", // Vermelho
  B: "#2A9D8F", // Verde Água
  C: "#457B9D", // Azul Médio
  D: "#F4A261", // Laranja
  E: "#E9C46A", // Amarelo Ouro
  F: "#6A4C93", // Roxo
  G: "#8AC926", // Lima
  H: "#FF595E", // Coral
  I: "#1982C4", // Azul Brilhante
  J: "#6D597A", // Vinho
  K: "#B56576", // Rosa Velho
  L: "#264653", // Petróleo
  N: "#BC4749", // Tijolo
  O: "#588157", // Couve
  P: "#3D405B", // Azul Marinho
  Q: "#81B29A", // Verde Salva
  R: "#E07A5F", // Terracota
  S: "#F2CC8F", // Areia
  T: "#A06CD5", // Ametista
};

const stanzas = [
  {
    index: 0,
    lines: [
      { text: "O meu olhar é nítido como um girassol.", rhyme: "A" },
      { text: "Tenho o costume de andar pelas estradas", rhyme: "B" },
      { text: "Olhando para a direita e para a esquerda,", rhyme: "C" },
      { text: "E de vez em quando olhando para trás...", rhyme: "D" },
      { text: "E o que vejo a cada momento", rhyme: "E" },
      { text: "É aquilo que nunca antes eu tinha visto,", rhyme: "F" },
      { text: "E eu sei dar por isso muito bem...", rhyme: "G" },
      { text: "Sei ter o pasmo essencial", rhyme: "H" },
      { text: "Que tem uma criança se, ao nascer,", rhyme: "I" },
      { text: "Reparasse que nascera deveras...", rhyme: "J" },
      { text: "Sinto-me nascido a cada momento", rhyme: "E" },
      { text: "Para a eterna novidade do Mundo...", rhyme: "K" },
    ]
  },
  {
    index: 1,
    lines: [
      { text: "Creio no mundo como num malmequer,", rhyme: "I" },
      { text: "Porque o vejo. Mas não penso nele", rhyme: "L" },
      { text: "Porque pensar é não compreender...", rhyme: "I" },
      { text: "O Mundo não se fez para pensarmos nele", rhyme: "L" },
      { text: "(Pensar é estar doente dos olhos)", rhyme: "N" },
      { text: "Mas para olharmos para ele e estarmos de acordo...", rhyme: "O" },
    ]
  },
  {
    index: 2,
    lines: [
      { text: "Eu não tenho filosofia: tenho sentidos...", rhyme: "P" },
      { text: "Se falo na Natureza não é porque saiba o que ela é,", rhyme: "Q" },
      { text: "Mas porque a amo, e amo-a por isso,", rhyme: "R" },
      { text: "Porque quem ama nunca sabe o que ama", rhyme: "S" },
      { text: "Nem sabe porque ama, nem o que é amar...", rhyme: "I" },
    ]
  },
  {
    index: 3,
    lines: [
      { text: "Amar é a eterna inocência,", rhyme: "T" },
      { text: "E a única inocência é não pensar...", rhyme: "I" },
    ]
  }
];

export default function Home() {
  const [selectedStanza, setSelectedStanza] = useState<number | null>(null);
  const [showMetrics, setShowMetrics] = useState(false);
  const [showStructure, setShowStructure] = useState(false);

  const firstLineSyllables = [
    { text: "O", num: 1 },
    { text: "meu", num: 2 },
    { text: "o", num: 3 },
    { text: "lhar", num: 4 },
    { text: "é", num: 5 },
    { text: "ní", num: 6 },
    { text: "ti", num: 7 },
    { text: "do", num: 8 },
    { text: "co", num: 9 },
    { text: "m'um", num: 10 },
    { text: "gi", num: 11 },
    { text: "ras", num: 12 },
    { text: "sol", num: "" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-foreground relative selection:bg-yellow-100 selection:text-yellow-900 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-yellow-500 via-transparent to-transparent" />

      {/* Floating Structure Card */}
      <AnimatePresence>
        {showStructure && (
          <motion.div
            initial={{ opacity: 0, x: 100, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            exit={{ opacity: 0, x: 100, rotate: 10 }}
            className="fixed right-8 top-32 z-50 w-72 h-auto"
          >
            <div className="relative bg-[#FFF9E6] p-6 shadow-[10px_10px_0px_rgba(0,0,0,0.05)] border-2 border-[#E6B800]/20 rounded-sm">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white font-serif shadow-sm">
                i
              </div>
              <h3 className="font-serif font-bold text-[#806600] mb-4 border-b border-[#E6B800]/20 pb-2">
                Estrutura Formal
              </h3>
              <p className="font-serif text-[#665200] leading-relaxed italic text-sm">
                O poema é composto por 26 versos, distribuídos em quatro estrofes de tamanho irregular: 12 versos, uma sextilha (6), uma quintilha (5) e um dístico (2).
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setShowStructure(false)}
                  className="text-xs font-sans font-bold uppercase tracking-tighter text-[#B38F00] hover:text-[#806600]"
                >
                  Fechar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Structure Toggle Button */}
      <button
        onClick={() => setShowStructure(true)}
        className="fixed left-8 top-1/2 -translate-y-1/2 z-40 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg border border-yellow-100 hover:scale-110 transition-all text-yellow-600 group"
      >
        <Info className="w-6 h-6" />
        <span className="absolute left-14 whitespace-nowrap bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Estrutura Formal
        </span>
      </button>

      <header className="fixed top-0 w-full z-10 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/manuscritos">
              <span className="text-sm font-serif italic text-muted-foreground hover:text-yellow-900 transition-colors cursor-pointer">
                Ver Manuscritos
              </span>
            </Link>
            <span className="font-serif font-bold text-lg tracking-tight text-foreground/80">
              Alberto Caeiro
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-16"
        >
          <div className="text-center space-y-4 mb-20">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-foreground leading-tight tracking-tight">
              O meu olhar é nítido como um girassol.
            </h1>
            <p className="text-lg text-muted-foreground font-light italic font-serif">
              Poema II
            </p>

            <div className="flex justify-center mt-6">
              <audio
                controls
                className="w-full max-w-md h-10 opacity-80 hover:opacity-100 transition-opacity"
                src="/audio/audio_todo.wav"
              >
                Seu navegador não suporta a reprodução de áudio.
              </audio>
            </div>
          </div>

          <div className="space-y-16 font-serif text-lg sm:text-xl leading-loose text-foreground/80">
            {stanzas.map((stanza) => (
              <div key={stanza.index} className="relative group">
                <div
                  onClick={() => setSelectedStanza(stanza.index)}
                  className="stanza-interactive group relative cursor-pointer"
                >
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 bg-yellow-100/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-yellow-800 text-sm font-sans border border-yellow-200/50 shadow-sm">
                    <span className="hidden sm:inline font-medium">Analisar</span>
                    <MousePointerClick className="w-4 h-4" />
                  </div>

                  <div className="transition-colors duration-300 group-hover:text-yellow-900 space-y-1">
                    {stanza.lines?.map((line, lIdx) => (
                      <div key={lIdx} className="flex items-center justify-between gap-4 group/line relative">
                        <div className="flex-1">
                          {stanza.index === 0 && lIdx === 0 ? (
                            <div className="flex items-start gap-4">
                              <div className="flex-1 relative">
                                {showMetrics ? (
                                  <div className="flex flex-wrap items-end gap-x-1 py-1">
                                    {firstLineSyllables.map((s, i) => (
                                      <div key={i} className="flex flex-col items-center">
                                        <span className="text-[10px] font-sans font-bold text-blue-500 h-4 leading-none">
                                          {s.num}
                                        </span>
                                        <span className="flex items-center">
                                          <span className="text-[#1982C4] font-medium">{s.text}</span>
                                          {i < firstLineSyllables.length - 1 && (
                                            <span className="text-gray-300 mx-0.5">|</span>
                                          )}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <span>{line.text}</span>
                                )}
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowMetrics(!showMetrics);
                                }}
                                className={`p-1.5 rounded-full transition-all ${showMetrics ? 'bg-blue-100 text-blue-600 scale-110' : 'bg-gray-100 text-gray-400 opacity-0 group-hover/line:opacity-100'}`}
                              >
                                <Ruler className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <span>{line.text}</span>
                          )}
                        </div>
                        <span
                          className="font-sans font-bold text-sm min-w-[1.5rem] text-center rounded px-1 opacity-60 group-hover/line:opacity-100 transition-opacity"
                          style={{
                            color: RHYME_COLORS[line.rhyme] || "#666",
                            backgroundColor: `${RHYME_COLORS[line.rhyme] || "#666"}15`
                          }}
                        >
                          {line.rhyme}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-xs text-center text-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-sans tracking-wide">
                  (Clique para ver a análise da {stanza.index + 1}ª estrofe)
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      <footer className="py-12 border-t border-border/40 mt-12 bg-white/50">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-4">
          <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <span className="font-serif text-2xl text-primary">🌻</span>
          </div>
          <p className="text-sm text-muted-foreground font-sans uppercase tracking-widest">
            Alberto Caeiro · Heterónimo de Fernando Pessoa
          </p>
        </div>
      </footer>

      <AnalysisSidebar
        stanzaIndex={selectedStanza ?? undefined}
        open={selectedStanza !== null}
        onOpenChange={(open) => !open && setSelectedStanza(null)}
      />
    </div>
  );
}
