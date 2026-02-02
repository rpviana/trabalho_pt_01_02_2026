import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

// Registering API routes and handling seed data
// Finalizing sidebar section headers logic.
export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.analysis.list.path, async (req, res) => {
    const items = await storage.getAnalysisItems();
    console.log(`Serving ${items.length} analysis items`);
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
        },
        // Manuscritos - Estrofe 1 (index 11)
        {
          stanzaIndex: 11,
          questionLabel: "Análise",
          questionText: "Análise da Estrofe 1",
          answerText: "Nesta primeira estrofe, o sujeito poético define desde logo a sua forma de estar no mundo. Ao dizer “O meu olhar é nítido como um girassol”, recorre a uma comparação que sublinha a clareza, a simplicidade e a naturalidade do seu olhar. Tal como o girassol se orienta naturalmente para a luz, também o eu poético olha a realidade sem filtros intelectuais ou simbólicos.\n\nQuando afirma “Tenho o costume de andar pelas estradas”, surge a deambulação como um elemento essencial da sua visão. O ato de caminhar não é apenas físico: é através do movimento que o sujeito poético se expõe ao mundo. Ao andar, ele vê; e ao ver, constrói a sua relação direta com a realidade. A visão nasce do contacto contínuo com o espaço percorrido, não da reflexão parada.\n\nA enumeração “olhando para a direita e para a esquerda, / E de vez em quando olhando para trás” mostra uma observação total e aberta. Esta deambulação permite-lhe uma visão múltipla e completa: nada é ignorado, tudo pode ser visto. Assim, ver e andar estão intimamente ligados, porque o conhecimento do mundo resulta da experiência sensorial do percurso, e não de uma análise abstrata.\n\nQuando o sujeito poético afirma “E o que vejo a cada momento / É aquilo que nunca antes eu tinha visto”, reforça-se a ideia de que cada passo gera uma nova perceção. O movimento constante faz com que cada visão seja inédita, even em lugares já percorridos. Caminhar é, portanto, condição para a renovação do olhar.\n\nPor fim, “E eu sei dar por isso muito bem…” revela a consciência dessa ligação entre visão e deambulação. O eu poético sabe que é através do andar, do olhar atento e do contacto direto com o mundo que apreende a realidade tal como ela é.",
          order: 1
        },
        // Manuscritos - Estrofes 2, 3, 4 (index 10)
        {
          stanzaIndex: 10,
          questionLabel: "Introdução",
          questionText: "Resposta à Pergunta 1",
          answerText: "Esta estrofe responde às perguntas: 1., 2. b), c) e d).\n\nAs principais ideias do poema são: deambulação e comunhão com a Natureza, através de comparações a elementos da natureza e descrições de caminhadas. O sensacionismo, através de vislumbres, com ênfase nos verbos “olhar” e “ver” e apreciação do momento presente. A recusa do pensamento metafísico, afirmando que “pensar é não compreender…”.",
          order: 1
        },
        {
          stanzaIndex: 10,
          questionLabel: "Interpretação",
          questionText: "2. b) Ênfase nos verbos 'olhar' e 'ver'",
          answerText: "A segunda estrofe, tal como a primeira, inicia com uma comparação a uma planta — elemento da Natureza. Esta comparação serve tanto para realçar a apreciação da Natureza, a primação dos sentidos, neste caso, a visão, sentimento expressado através do uso do verbo “ver”, como também a defesa do objetivismo e crença do “Mundo” (realidade) tal como ele é, sem pensar que poderia ser diferente. Esta crença e aceitação da realidade, estende-se pelo resto da estrofe. Em versos como “Porque pensar é não compreender”, o heterónimo afirma que a racionalização só cria confusão a quem pensa, assim afastando-se da aceitação objetiva da realidade, já que o “O Mundo não se fez para pensarmos nele”. Alberto Caeiro também afirma que a necessidade de pensamento, provém da falta de agarro aos sentidos e apreciação dos mesmos com a metáfora “estar doente dos olhos” onde a doença se refere a esta privação do sentir. Para finalizar a estrofe, o verso 18 sintetiza a conceção objetiva da realidade que o eu lírico apresenta, uma realidade em que a aceitamos como ela é, estando de acordo total de como o Mundo é, em que usamos o sensacionismo para apreciar, admirar e deambular por este Mundo (o poema remete novamente para o uso do verbo “olhar” para exprimir esta ideia).",
          order: 2
        },
        {
          stanzaIndex: 10,
          questionLabel: "Interpretação",
          questionText: "2. c) e d) Rejeição de Filosofias e Contradição",
          answerText: "A terceira estrofe inicia-se com o sujeito poético a tocar numa das principais temáticas da poesia bucólica — rejeição de filosofias e primação das sensações — temática amplamente explorada ao longo do poema com os verbos “olhar” e “ver” a referirem-se ao sentido da visão. O verso 19 continua esta exploração, com uma afirmação de acordo com a conceção bucólica da realidade referida anteriormente, optando sentidos a uma filosofia pensada. Os versos posteriores demonstram como o Mestre de todos os heterónimos segue os seus sentidos para tudo na vida e recusa pensamento, even no mais ama na vida — a Natureza. Caeiro não compreende racionalmente a Natureza e é aí que reside a verdadeira compreensão — na inocência de não pensar por que se ama — pensar por que se ama apenas distorce o sentimento, perdendo a pureza, tal como os sentimentos exprimidos por um poeta. Adicionalmente, está presente uma contradição entre esta e a segunda estrofe. Nessa estrofe, o eu lírico dita que usa os sentidos (com destaque para a visão) para usufruir das sensações que o Mundo tem a oferecer sem pensar sobre o assunto. Mas na terceira estrofe o poeta apresenta um sentimento específico, o amor e afirma que “Porque quem ama nunca sabe o que ama / Nem sabe porque ama, nem o que é amar…” estando assim a definir um sentimento — um ato racional — mostrando assim a contradição presente with a estrofe anterior onde qualquer racionalização é desprezada.",
          order: 3
        },
        {
          stanzaIndex: 10,
          questionLabel: "Interpretação",
          questionText: "2. e) A Inocência do Não-Pensar",
          answerText: "A última estrofe, curta mas impactante, finaliza a linha de pensamento construída ao longo do poema. O verso “Amar é a eterna inocência” remete para a mesma ideia do verso da primeira estrofe “Sinto-me nascido a cada momento”, onde o sujeito poético apresenta-se a visualizar o mundo como os dos olhos de uma criança, inocentes e puros, pois uma criança não pensa, apenas sente. O último verso “E a única inocência é não pensar…” exprime perfeitamente a benção da inocência presente na infância e como ela é a residência do amor.",
          order: 4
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
        imageUrl: "/manuscrito_estrofes1_1.jpeg",
        order: 1
      });
      await storage.createManuscript({
        title: "Manuscrito: 2ª, 3ª e 4ª Estrofes",
        description: "Continuação do poema com as estrofes finais.",
        imageUrl: "/manuscrito_estrofes234_1.jpeg",
        order: 2
      });
    }
  };

  seedData();

  return httpServer;
}
