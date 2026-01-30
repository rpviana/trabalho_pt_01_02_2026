import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.analysis.list.path, async (req, res) => {
    const items = await storage.getAnalysisItems();
    res.json(items);
  });

  // Seed data function
  const seedData = async () => {
    const existing = await storage.getAnalysisItems();
    if (existing.length === 0) {
      const data = [
        {
          questionLabel: "1.",
          questionText: "Apresentar as ideias principais do poema.",
          answerText: "As principais ideias do poema são: deambulação e comunhão com a Natureza, através de comparações a elementos da natureza e descrições de caminhadas. O sensacionismo, através de vislumbres, com ênfase nos verbos “olhar” e “ver” e apreciação do momento presente. A recusa do pensamento metafísico, afirmando que “pensar é não compreender…”",
          order: 1
        },
        {
          questionLabel: "2. a)",
          questionText: "Esclarecimento da relação entre a visão e a deambulação presente na primeira estrofe.",
          answerText: "Nesta primeira estrofe, o sujeito poético define desde logo a sua forma de estar no mundo. Quando afirma “Tenho o costume de andar pelas estradas”, surge a deambulação como um elemento essencial da sua visão. O ato de caminhar não é apenas físico: é através do movimento que o sujeito poético se expõe ao mundo. Ao andar, ele vê; e ao ver, constrói a sua relação direta com a realidade. A visão nasce do contacto contínuo com o espaço percorrido.",
          order: 2
        },
        {
          questionLabel: "2. b)",
          questionText: "Interpretação do uso dos verbos 'olhar' e 'ver', ao longo do poema.",
          answerText: "O poema enfatiza o sensacionismo visual através da repetição dos verbos 'olhar' e 'ver'. Estes verbos sublinham a primazia da visão como o sentido que permite captar a realidade objetiva ('O meu olhar é nítido...', 'Porque o vejo'), em oposição ao pensamento abstrato.",
          order: 3
        },
        {
          questionLabel: "2. c)",
          questionText: "Explicação do sentido do verso 19, tendo por base a conceção da realidade de Alberto Caeiro.",
          answerText: "O verso 19 ('Eu não tenho filosofia: tenho sentidos...') resume a postura anti-metafísica de Caeiro. Para ele, compreender a realidade não é pensar sobre ela, mas sim senti-la diretamente. Ele rejeita a filosofia especulativa em favor da experiência sensorial imediata e inocente.",
          order: 4
        },
        {
          questionLabel: "2. d)",
          questionText: "Explicitação da contradição presente entre a segunda e a terceira estrofes.",
          answerText: "Existe uma aparente contradição: na segunda estrofe, o eu lírico rejeita o pensamento ('Pensar é estar doente dos olhos'). Contudo, na terceira estrofe, ao tentar explicar o seu amor pela Natureza ('Porque quem ama nunca sabe o que ama...'), acaba por desenvolver uma argumentação quase filosófica ou racional sobre a natureza do amor, o que contrasta com a sua recusa anterior de qualquer intelectualização.",
          order: 5
        },
        {
          questionLabel: "2. e)",
          questionText: "Identificação e comentário do recurso expressivo presente no primeiro verso da primeira estrofe.",
          answerText: "O recurso é a COMPARAÇÃO ('como um girassol'). Esta imagem sugere que o olhar do sujeito poético é natural, heliotrópico (volta-se para a luz/realidade) e desprovido de subjetividade complexa, tal como a planta.",
          order: 6
        },
        {
          questionLabel: "2. f)",
          questionText: "Análise do poema quanto aos seus aspetos formais.",
          answerText: "O poema é constituído por versos livres (sem métrica regular) e brancos (sem rima), o que reforça a ideia de naturalidade e espontaneidade do discurso poético, em consonância com o 'olhar nítido' e simples que o poeta defende. A linguagem é coloquial e simples.",
          order: 7
        }
      ];

      for (const item of data) {
        await storage.createAnalysisItem(item);
      }
      console.log("Database seeded with analysis items.");
    }
  };

  seedData();

  return httpServer;
}
