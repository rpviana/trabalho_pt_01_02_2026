import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MousePointerClick } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { AnalysisSidebar } from "@/components/AnalysisSidebar";

const MANUSCRIPT_1_IMAGES = [
    "/manuscrito_estrofes1_1.jpeg",
    "/manuscrito_estrofes1_2.jpeg"
];

const MANUSCRIPT_2_IMAGES = [
    "/manuscrito_estrofes234_1.jpeg",
    "/manuscrito_estrofes234_2.jpeg",
    "/manuscrito_estrofes234_3.jpeg"
];

function ManuscriptStack({ images, alt, onAnalyze }: { images: string[], alt: string, onAnalyze: () => void }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    return (
        <div className="relative group perspective-1000 w-full aspect-[3/4] sm:aspect-[4/5] md:aspect-auto">
            <AnimatePresence mode="popLayout">
                {images.map((img, idx) => {
                    const isTop = idx === currentIndex;
                    const offset = (idx - currentIndex + images.length) % images.length;

                    if (offset > 2) return null; // Only show top 3 images

                    return (
                        <motion.div
                            key={img}
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{
                                opacity: 1 - offset * 0.2,
                                scale: 1 - offset * 0.05,
                                y: offset * -12,
                                x: offset * 8,
                                zIndex: images.length - offset,
                                rotate: isTop ? 1 : offset * 2
                            }}
                            exit={{ opacity: 0, scale: 0.5, x: 100, rotate: 15 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="absolute inset-0 cursor-pointer"
                            onClick={isTop ? nextImage : undefined}
                            style={{ pointerEvents: isTop ? 'auto' : 'none' }}
                        >
                            <div className="relative h-full w-full shadow-2xl rounded-sm overflow-hidden border-8 border-white bg-white min-h-[300px]">
                                <img
                                    src={img}
                                    alt={`${alt} - Foto ${idx + 1}`}
                                    className="w-full h-full object-cover sepia-[.1] hover:sepia-0 transition-all duration-700"
                                    onError={(e) => {
                                        console.error("Failed to load image:", img);
                                        e.currentTarget.style.border = "5px solid red";
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <span className="text-[8px] text-black/20 font-sans uppercase tracking-[0.2em]">
                                        {alt} - {idx + 1}
                                    </span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/5 to-transparent mix-blend-multiply pointer-events-none" />

                                {isTop && (
                                    <div className="absolute bottom-4 right-4 flex gap-2">
                                        <div
                                            onClick={(e) => { e.stopPropagation(); onAnalyze(); }}
                                            className="bg-yellow-100/90 text-yellow-900 px-4 py-2 rounded-full font-serif font-medium flex items-center gap-2 shadow-lg hover:bg-yellow-200 transition-colors"
                                        >
                                            <MousePointerClick className="w-4 h-4" />
                                            <span className="text-xs">Analisar</span>
                                        </div>
                                    </div>
                                )}

                                {isTop && images.length > 1 && (
                                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-2 py-1 rounded text-[10px] font-sans">
                                        {currentIndex + 1} / {images.length}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
            <div className="absolute -bottom-8 left-0 right-0 text-center">
                <p className="text-xs text-muted-foreground font-sans italic">
                    {images.length > 1 ? "Clique na imagem para rodar as fotos" : "Foto original do manuscrito"}
                </p>
            </div>
        </div>
    );
}

export default function Manuscritos() {
    const [selectedStanza, setSelectedStanza] = useState<number | null>(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-foreground relative selection:bg-yellow-100 selection:text-yellow-900">
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-yellow-500 via-transparent to-transparent" />

            <header className="fixed top-0 w-full z-10 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-border/40">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/">
                        <a className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-serif">Voltar ao Poema</span>
                        </a>
                    </Link>
                    <span className="font-serif font-bold text-lg tracking-tight text-foreground/80">
                        Manuscritos
                    </span>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-32"
                >
                    {/* Title */}
                    <motion.div variants={itemVariants} className="text-center space-y-4">
                        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-foreground leading-tight tracking-tight">
                            Os Manuscritos
                        </h1>
                        <p className="text-lg text-muted-foreground font-light italic font-serif max-w-2xl mx-auto">
                            "O meu olhar é nítido como um girassol..."
                        </p>
                    </motion.div>

                    {/* Section 1: Stanza 1 */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            variants={itemVariants}
                            className="space-y-6 cursor-pointer group hover:bg-black/5 p-6 -m-6 rounded-xl transition-colors"
                            onClick={() => setSelectedStanza(11)}
                        >
                            <h2 className="font-serif text-2xl text-yellow-900/80 italic border-b border-yellow-900/10 pb-2 inline-block">
                                Estrofe 1
                            </h2>
                            <div className="prose prose-stone prose-lg leading-relaxed text-foreground/80 font-serif" onClick={() => setSelectedStanza(11)}>
                                <p className="font-medium text-yellow-900/90 italic mb-4">
                                    Esta estrofe responde às perguntas: 2. a), e) e f).
                                </p>
                                <p>
                                    Nesta primeira estrofe, o sujeito poético define desde logo a sua forma de estar no mundo. Ao dizer “O meu olhar é nítido como um girassol”, recorre a uma comparação que sublinha a clareza, a simplicidade e a naturalidade do seu olhar. Tal como o girassol se orienta naturalmente para a luz, também o eu poético olha a realidade sem filtros intelectuais ou simbólicos.
                                </p>
                                <p>
                                    Quando afirma “Tenho o costume de andar pelas estradas”, surge a deambulação como um elemento essencial da sua visão. O ato de caminhar não é apenas físico: é através do movimento que o sujeito poético se expõe ao mundo. Ao andar, ele vê; e ao ver, constrói a sua relação direta com a realidade. A visão nasce do contacto contínuo com o espaço percorrido, não da reflexão parada.
                                </p>
                                <p>
                                    A enumeração “olhando para a direita e para a esquerda, / E de vez em quando olhando para trás” mostra uma observação total e aberta. Esta deambulação permite-lhe uma visão múltipla e completa: nada é ignorado, tudo pode ser visto. Assim, ver e andar estão intimamente ligados, porque o conhecimento do mundo resulta da experiência sensorial do percurso, e não de uma análise abstrata.
                                </p>
                                <p>
                                    Quando o sujeito poético afirma “E o que vejo a cada momento / É aquilo que nunca antes eu tinha visto”, reforça-se a ideia de que cada passo gera uma nova perceção. O movimento constante faz com que cada visão seja inédita, mesmo em lugares já percorridos. Caminhar é, portanto, condição para a renovação do olhar.
                                </p>
                                <p>
                                    Por fim, “E eu sei dar por isso muito bem…” revela a consciência dessa ligação entre visão e deambulação. O eu poético sabe que é através do andar, do olhar atento e do contacto direto com o mundo que apreende a realidade tal como ela é.
                                </p>

                                <p className="text-sm font-sans text-yellow-800 font-medium italic mt-4 opacity-70 group-hover:opacity-100 transition-opacity">
                                    (Clique para ver análise detalhada)
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="relative">
                            <ManuscriptStack
                                images={MANUSCRIPT_1_IMAGES}
                                alt="Manuscrito da Estrofe 1"
                                onAnalyze={() => setSelectedStanza(11)}
                            />
                        </motion.div>
                    </section>

                    {/* Section 2: Stanzas 2, 3, 4 */}
                    <section className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                        <motion.div variants={itemVariants} className="space-y-6 md:order-2 cursor-pointer group hover:bg-black/5 p-6 -m-6 rounded-xl transition-colors" onClick={() => setSelectedStanza(10)}>
                            <h2 className="font-serif text-2xl text-yellow-900/80 italic border-b border-yellow-900/10 pb-2 inline-block">
                                Estrofes 2, 3 e 4
                            </h2>
                            <div className="prose prose-stone prose-lg leading-relaxed text-foreground/80 font-serif">
                                <p className="font-medium text-yellow-900/90 italic mb-4">
                                    Esta estrofe responde às perguntas: 1., 2. b), c) e d).
                                </p>
                                <p>
                                    As principais ideias do poema são: deambulação e comunhão com a Natureza, através de comparações a elementos da natureza e descrições de caminhas. O sensacionismo, através de vislumbres, com ênfase nos verbos “olhar” e “ver” e apreciação do momento presente. A recusa do pensamento metafísico, afirmando que “pensar é não compreender…”.
                                </p>
                                <p>
                                    A segunda estrofe, tal como a primeira, inicia com uma comparação a uma planta — elemento da Natureza. Esta comparação serve tanto para realçar a apreciação da Natureza, a primação dos sentidos, neste caso, a visão, sentimento expressado através do uso do verbo “ver”, como também a defesa do objetivismo e crença do “Mundo” (realidade) tal como ele é, sem pensar que poderia ser diferente. Esta crença e aceitação da realidade, estende-se pelo resto da estrofe. Em versos como “Porque pensar é não compreender”, o heterónimo afirma que a racionalização só cria confusão a quem pensa, assim afastando-se da aceitação objetiva da realidade, já que o “O Mundo não se fez para pensarmos nele”. Alberto Caeiro também afirma que a necessidade de pensamento, provém da falta de agarro aos sentidos e apreciação dos mesmos com a metáfora “estar doente dos olhos” onde a doença se refere a esta privação do sentir. Para finalizar a estrofe, o verso 18 sintetiza a conceção objetiva da realidade que o eu lírico apresenta, uma realidade em que a aceitamos como ela é, estando de acordo total de como o Mundo é, em que usamos o sensacionismo para apreciar, admirar e deambular por este Mundo (o poema remete novamente para o uso do verbo “olhar” para exprimir esta ideia).
                                </p>
                                <p>
                                    A terceira estrofe inicia-se com o sujeito poético a tocar numa das principais temáticas da poesia bucólica — rejeição de filosofias e primação das sensações — temática amplamente explorada ao longo do poema com os verbos “olhar” e “ver” a referirem-se ao sentido da visão. O verso 19 continua esta exploração, com uma afirmação de acordo com a conceção bucólica da realidade referida anteriormente, optando sentidos a uma filosofia pensada. Os versos posteriores demonstram como o Mestre de todos os heterónimos segue os seus sentidos para tudo na vida e recusa pensamento, mesmo no mais ama na vida — a Natureza. Caeiro não compreende racionalmente a Natureza e é aí que reside a verdadeira compreensão — na inocência de não pensar por que se ama — pensar por que se ama apenas distorce o sentimento, perdendo a pureza, tal como os sentimentos exprimidos por um poeta. Adicionalmente, está presente uma contradição entre esta e a segunda estrofe. Nessa estrofe, o eu lírico dita que usa os sentidos (com destaque para a visão) para usufruir das sensações que o Mundo tem a oferecer sem pensar sobre o assunto. Mas na terceira estrofe o poeta apresenta um sentimento específico, o amor e afirma que “Porque quem ama nunca sabe o que ama / Nem sabe porque ama, nem o que é amar…” estando assim a definir um sentimento — um ato racional — mostrando assim a contradição presente com a estrofe anterior onde qualquer racionalização é desprezada.
                                </p>
                                <p>
                                    A última estrofe, curta mas impactante, finaliza a linha de pensamento construída ao longo do poema. O verso “Amar é a eterna inocência” remete para a mesma ideia do verso da primeira estrofe “Sinto-me nascido a cada momento”, onde o sujeito poético apresenta-se a visualizar o mundo como os dos olhos de uma criança, inocentes e puros, pois uma criança não pensa, apenas sente. O último verso “E a única inocência é não pensar…” exprime perfeitamente a benção da inocência presente na infância e como ela é a residência do amor.
                                </p>

                                <p className="text-sm font-sans text-yellow-800 font-medium italic mt-4 opacity-70 group-hover:opacity-100 transition-opacity">
                                    (Clique para ver análise detalhada)
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="relative">
                            <ManuscriptStack
                                images={MANUSCRIPT_2_IMAGES}
                                alt="Manuscrito das Estrofes 2, 3 e 4"
                                onAnalyze={() => setSelectedStanza(10)}
                            />
                        </motion.div>
                    </section>

                </motion.div>
            </main>

            <footer className="py-12 border-t border-border/40 mt-12 bg-white/50">
                <div className="max-w-3xl mx-auto px-6 text-center space-y-4">
                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <span className="font-serif text-2xl text-primary">🌻</span>
                    </div>
                    <p className="text-sm text-muted-foreground font-sans uppercase tracking-widest">
                        Alberto Caeiro · O Guardador de Rebanhos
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
