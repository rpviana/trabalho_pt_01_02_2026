import { db } from "./db";
// Database and Memory Storage Implementation
import { analysisItems, manuscripts, type AnalysisItem, type InsertAnalysisItem, type Manuscript, type InsertManuscript } from "@shared/schema";

export interface IStorage {
  getAnalysisItems(): Promise<AnalysisItem[]>;
  createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem>;
  getManuscripts(): Promise<Manuscript[]>;
  createManuscript(item: InsertManuscript): Promise<Manuscript>;
}

export class DatabaseStorage implements IStorage {
  async getAnalysisItems(): Promise<AnalysisItem[]> {
    return await db!.select().from(analysisItems).orderBy(analysisItems.order);
  }

  async createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem> {
    const [newItem] = await db!.insert(analysisItems).values(item).returning();
    return newItem;
  }

  async getManuscripts(): Promise<Manuscript[]> {
    return await db!.select().from(manuscripts).orderBy(manuscripts.order);
  }

  async createManuscript(item: InsertManuscript): Promise<Manuscript> {
    const [newItem] = await db!.insert(manuscripts).values(item).returning();
    return newItem;
  }
}

export class MemStorage implements IStorage {
  private analysisItems: AnalysisItem[] = [
    {
      id: 1,
      stanzaIndex: 0,
      questionLabel: "Análise",
      questionText: "O Primado da Visão",
      answerText: "Nesta primeira estrofe, Caeiro estabelece o seu princípio fundamental: a primazia da visão sobre o pensamento. Ao comparar o seu olhar ao de um girassol, sublinha a naturalidade e a objetividade da sua relação com o mundo. O 'costume de andar pelas estradas' simboliza uma existência vivida em contacto direto com a realidade física, sem mediação intelectual. A 'eterna novidade do Mundo' advém da capacidade de ver cada coisa como se fosse a primeira vez, num 'pasmo essencial' que recusa o hábito e a rotina percetiva.",
      order: 1,
    },
    {
      id: 2,
      stanzaIndex: 1,
      questionLabel: "Análise",
      questionText: "A Recusa do Pensamento Metafísico",
      answerText: "Aqui, o poeta afirma a sua crença no mundo baseada na evidência sensorial ('Porque o vejo'). Caeiro rejeita o pensamento como via de acesso à verdade, considerando-o uma doença ('estar doente dos olhos'). Para ele, pensar sobre o mundo é distorcê-lo, é 'não compreender'. A verdadeira compreensão reside na aceitação simples e direta da existência das coisas, 'estando de acordo' com elas através do olhar, sem procurar significados ocultos ou transcendentes.",
      order: 1,
    },
    {
      id: 3,
      stanzaIndex: 2,
      questionLabel: "Análise",
      questionText: "Sentir vs. Filosofar",
      answerText: "Esta estrofe condensa a postura anti-intelectualista de Caeiro: 'Eu não tenho filosofia: tenho sentidos'. O poeta substitui a especulação filosófica pela experiência sensorial e amorosa da Natureza. Amar a Natureza não implica conhecê-la racionalmente ou defini-la, mas sim aceitá-la na sua plenitude. O conhecimento racional é visto como uma barreira ao verdadeiro amor e conexão com o real, pois 'quem ama nunca sabe o que ama' nem precisa de o saber.",
      order: 1,
    },
    {
      id: 4,
      stanzaIndex: 3,
      questionLabel: "Análise",
      questionText: "A Inocência do Não-Pensar",
      answerText: "Na conclusão do poema, Caeiro associa o amor à 'eterna inocência', e esta, por sua vez, à ausência de pensamento. A 'única inocência' é o estado de pureza percetiva anterior à contaminação pela razão ou pela consciência reflexiva. Manter-se inocente é viver num estado de comunhão instintiva com o mundo, aceitando as coisas como são, sem a necessidade de as questionar ou interpretar.",
      order: 1,
    },
    {
      id: 5,
      stanzaIndex: 10,
      questionLabel: "Introdução",
      questionText: "Resposta à Pergunta 1",
      answerText: "As principais ideias do poema são: deambulação e comunhão com a Natureza, através de comparações a elementos da natureza e descrições de caminhadas. O sensacionismo, através de vislumbres, com ênfase nos verbos “olhar” e “ver” e apreciação do momento presente. A recusa do pensamento metafísico, afirmando que “pensar é não compreender…”.",
      order: 1,
    },
    {
      id: 6,
      stanzaIndex: 10,
      questionLabel: "Interpretação",
      questionText: "Respostas às perguntas 2:\n\nb) Ênfase nos verbos 'olhar' e 'ver'",
      answerText: "A segunda estrofe, tal como a primeira, inicia com uma comparação a uma planta — elemento da Natureza. Esta comparação serve tanto para realçar a apreciação da Natureza, a primação dos sentidos, neste caso, a visão, sentimento expressado através do uso do verbo “ver”, como também a defesa do objetivismo e crença do “Mundo” (realidade) tal como ele é, sem pensar que poderia ser diferente. Esta crença e aceitação da realidade, estende-se pelo resto da estrofe. Em versos como “Porque pensar é não compreender”, o heterónimo afirma que a racionalização só cria confusão a quem pensa, assim afastando-se da aceitação objetiva da realidade, ya que o “O Mundo não se fez para pensarmos nele”. Alberto Caeiro também afirma que a necessidade de pensamento, provém da falta de agarro aos sentidos e apreciação dos mesmos com a metáfora “estar doente dos olhos” onde a doença se refere a esta privação do sentir. Para finalizar a estrofe, o verso 18 sintetiza a conceção objetiva da realidade que o eu lírico apresenta, uma realidade em que a aceitamos como ela é, estando de acordo total de como o Mundo é, em que usamos o sensacionismo para apreciar, admirar e deambular por este Mundo (o poema remete novamente para o uso do verbo “olhar” para exprimir esta ideia).",
      order: 2,
    },
    {
      id: 7,
      stanzaIndex: 10,
      questionLabel: "Interpretação",
      questionText: "c) Rejeição de Filosofias",
      answerText: "O verso 19 continua esta exploração, com uma afirmação de acordo com a conceção bucólica da realidade referida anteriormente, optando sentidos a uma filosofia pensada.",
      order: 3,
    },
    {
      id: 10,
      stanzaIndex: 10,
      questionLabel: "Interpretação",
      questionText: "d) Contradição",
      answerText: "Adicionalmente, está presente uma contradição entre esta e a segunda estrofe. Nessa estrofe, o eu lírico dita que usa os sentidos (com destaque para a visão) para usufruir das sensações que o Mundo tem a oferecer sem pensar sobre o assunto. Mas na terceira estrofe o poeta apresenta um sentimento específico, o amor e afirma que \n“Porque quem ama nunca sabe o que ama\nNem sabe porque ama, nem o que é amar…”\nestando assim a definir um sentimento — um ato racional — mostrando assim a contradição presente com a estrofe anterior onde qualquer racionalização é desprezada,",
      order: 4,
    },
    {
      id: 9,
      stanzaIndex: 11,
      questionLabel: "Análise",
      questionText: "Análise da Estrofe 1",
      answerText: "Nesta primeira estrofe, o sujeito poético define desde logo a sua forma de estar no mundo. Ao dizer “O meu olhar é nítido como um girassol”, recorre a uma comparação que sublinha a clareza, a simplicidade e a naturalidade do seu olhar. Tal como o girassol se orienta naturalmente para a luz, também o eu poético olha a realidade sem filtros intelectuais ou simbólicos.\n\nQuando afirma “Tenho o costume de andar pelas estradas”, surge a deambulação como um elemento essencial da sua visão. O ato de caminhar não é apenas físico: é através do movimento que o sujeito poético se expõe ao mundo. Ao andar, ele vê; e ao ver, constrói a sua relação direta com a realidade. A visão nasce do contacto contínuo com o espaço percorrido, não da reflexão parada.\n\nA enumeração “olhando para a direita e para a esquerda, / E de vez em quando olhando para trás” mostra uma observação total e aberta. Esta deambulação permite-lhe uma visão múltipla e completa: nada é ignorado, tudo pode ser visto. Assim, ver e andar estão intimamente ligados, porque o conhecimento do mundo resulta da experiência sensorial do percurso, e não de uma análise abstrata.\n\nQuando o sujeito poético afirma “E o que vejo a cada momento / É aquilo que nunca antes eu tinha visto”, reforça-se a ideia de que cada passo gera uma nova perceção. O movimento constante faz com que cada visão seja inédita, mesmo em lugares já percorridos. Caminhar é, portanto, condição para a renovação do olhar.\n\nPor fim, “E eu sei dar por isso muito bem…” revela a consciência dessa ligação entre visão e deambulação. O eu poético sabe que é através do andar, do olhar atento e do contacto direto com o mundo que apreende a realidade tal como ela é.",
      order: 1,
    }
  ];
  private manuscripts: Manuscript[] = [];
  private currentIdAnalysis = 11;
  private currentIdManuscript = 1;

  async getAnalysisItems(): Promise<AnalysisItem[]> {
    return [...this.analysisItems].sort((a, b) => a.order - b.order);
  }

  async createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem> {
    const newItem = { ...item, id: this.currentIdAnalysis++ };
    this.analysisItems.push(newItem);
    return newItem;
  }

  async getManuscripts(): Promise<Manuscript[]> {
    return this.manuscripts.sort((a, b) => a.order - b.order);
  }

  async createManuscript(item: InsertManuscript): Promise<Manuscript> {
    const newItem = { ...item, id: this.currentIdManuscript++ };
    this.manuscripts.push(newItem);
    return newItem;
  }
}

export const storage = db ? new DatabaseStorage() : new MemStorage();
