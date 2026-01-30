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

  app.get(api.manuscripts.list.path, async (req, res) => {
    const items = await storage.getManuscripts();
    res.json(items);
  });

  // Seed data function
  const seedData = async () => {
    const existing = await storage.getAnalysisItems();
    if (existing.length === 0) {
      const data = [
        // Stanza 1 (index 0)
        {
          stanzaIndex: 0,
          questionLabel: "1.",
          questionText: "Apresentar as ideias principais do poema.",
          answerText: "As principais ideias do poema são: deambulação e comunhão com a Natureza, através de comparações a elementos da natureza e descrições de caminhadas. O sensacionismo, através de vislumbres, com ênfase nos verbos “olhar” e “ver” e apreciação do momento presente. A recusa do pensamento metafísico, afirmando que “pensar é não compreender…”",
          order: 1
        },
        {
          stanzaIndex: 0,
          questionLabel: "2. a)",
          questionText: "Esclarecimento da relação entre a visão e a deambulação presente na primeira estrofe.",
          answerText: "Nesta primeira estrofe, o sujeito poético define desde logo a sua forma de estar no mundo. Ao dizer “O meu olhar é nítido como um girassol”, recorre a uma comparação que sublinha a clareza, a simplicidade e a naturalidade do seu olhar. Tal como o girassol se orienta naturalmente para a luz, também o eu poético olha a realidade sem filtros intelectuais ou simbólicos. Quando afirma “Tenho o costume de andar pelas estradas”, surge a deambulação como um elemento essencial da sua visão. O ato de caminhar não é apenas físico: é através do movimento que o sujeito poético se expõe ao mundo.",
          order: 2
        },
        // Stanza 2 (index 1)
        {
          stanzaIndex: 1,
          questionLabel: "2. b)",
          questionText: "Interpretação do uso dos verbos 'olhar' e 'ver', ao longo do poema.",
          answerText: "A segunda estrofe, tal como a primeira, inicia com uma comparação a uma planta — elemento da Natureza. Esta comparação serve tanto para realçar a apreciação da Natureza, a primação dos sentidos, neste caso, a visão, sentimento expressado através do uso do verbo “ver”, como também a defesa do objetivismo e crença do “Mundo” (realidade) tal como ele é, sem pensar que poderia ser diferente.",
          order: 3
        },
        // Stanza 3 (index 2)
        {
          stanzaIndex: 2,
          questionLabel: "2. c)",
          questionText: "Explicação do sentido do verso 19, tendo por base a conceção da realidade de Alberto Caeiro.",
          answerText: "A terceira estrofe inicia-se com o sujeito poético a tocar numa das principais temáticas da poesia bucólica — rejeição de filosofias e primação das sensações — temática amplamente explorada ao longo do poema com os verbos “olhar” e “ver” a referirem-se ao sentido da visão. O verso 19 continua esta exploração, com uma afirmação de acordo com a conceção bucólica da realidade referida anteriormente, optando sentidos a uma filosofia pensada.",
          order: 4
        },
        {
          stanzaIndex: 2,
          questionLabel: "2. d)",
          questionText: "Explicitação da contradição presente entre a segunda e a terceira estrofes.",
          answerText: "“Porque quem ama nunca sabe o que ama / Nem sabe porque ama, nem o que é amar…” estando assim a definir um sentimento — um ato racional — mostrando assim a contradição presente com a estrofe anterior onde qualquer racionalização é desprezada.",
          order: 5
        },
        // Stanza 4 (index 3)
        {
          stanzaIndex: 3,
          questionLabel: "2. e)",
          questionText: "Identificação e comentário do recurso expressivo presente no primeiro verso da primeira estrofe.",
          answerText: "O verso “Amar é a eterna inocência” remete para a mesma ideia do verso da primeira estrofe “Sinto-me nascido a cada momento”, onde o sujeito poético apresenta-se a visualizar o mundo como os dos olhos de uma criança, inocentes e puros, pois uma criança não pensa, apenas sente. O último verso “E a única inocência é não pensar…” exprime perfeitamente a benção da inocência presente na infância.",
          order: 6
        }
      ];

      for (const item of data) {
        await storage.createAnalysisItem(item);
      }
    }

    const existingManuscripts = await storage.getManuscripts();
    if (existingManuscripts.length === 0) {
      await storage.createManuscript({
        title: "Manuscrito: 1ª Estrofe",
        description: "Registo original da primeira estrofe no caderno do poeta.",
        imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000",
        order: 1
      });
      await storage.createManuscript({
        title: "Manuscrito: 2ª, 3ª e 4ª Estrofes",
        description: "Continuação do poema com as estrofes finais.",
        imageUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1000",
        order: 2
      });
    }
  };

  seedData();

  return httpServer;
}
