export interface DifferentialItem {
  id: string;
  number: string;
  title: string;
  description: string;
  metric: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface VideoReelItem {
  id: string;
  tag: string;
  title: string;
  caption: string;
  videoUrl: string;
  posterImage: string;
  posterAlt: string;
  duration: string;
}

export interface FrameTemplate {
  id: string;
  category: string;
  shortLabel: string;
  eventTitle: string;
  eventSubtitle: string;
  dateLabel: string;
  themeBg: string;
  themeText: string;
  themeAccent: string;
  borderColor: string;
  photoImage: string;
  caption: string;
  guestbookNote: string;
}

export interface EventSegment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlight: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  event: string;
  quote: string;
  metrics: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '5573998115785';
export const WHATSAPP_DISPLAY = '(73) 99811-5785';
export const INSTAGRAM_HANDLE = '@goclickoficial';
export const INSTAGRAM_URL = 'https://instagram.com/goclickoficial';
export const SERVICE_REGION = 'Teixeira de Freitas - BA e região';
export const STRIP_FOOTER_SIGNATURE = 'Marque @goclickoficial • (73) 99811-5785';
export const GOCLICK_LOGO_URL = '/assets/aistudio/Design_sem_nome_249720e5.jpg';
export const BACKGROUND_AUDIO_URL =
  'https://res.cloudinary.com/jfhod9c2/video/upload/v1796615981/Vance_Joy_-_Riptide_Official_Video_-_Mushroom.mp3';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá, equipe GoClick! Gostaria de solicitar um orçamento para o Totem Retrô no meu evento.'
);

export const SHOWROOM_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Assisti aos vídeos da GoClick e quero essa experiência no meu evento.'
);

export const SIMULATOR_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá, equipe GoClick! Acabei de testar o Simulador do Totem Online e gostaria de um orçamento para meu evento.'
);

export const HERO_TOTEM_IMAGE = '/src/assets/images/totem_madeira_hero_1796590361281.jpg';
export const EXPERIENCE_TOTEM_IMAGE = '/src/assets/images/totem_madeira_detail_1796590361508.jpg';

export const DEMO_CAPTURE_IMAGES = [
  '/src/assets/images/event_wedding_1796589533656.jpg',
  '/src/assets/images/event_birthday_1796589534992.jpg',
  '/src/assets/images/event_graduation_1796589534549.jpg',
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'unlimited',
    number: '01',
    title: 'Fotos Ilimitadas',
    description: 'Cliques à vontade durante todo o período contratado para que ninguém fique sem registro.',
    metric: '100% ilimitado',
  },
  {
    id: 'instant-print',
    number: '02',
    title: 'Impressão Personalizada',
    description:
      'Escolha entre tirinha, Polaroid ou foto tradicional 10x15 cm. Você personaliza o layout das fotos junto com a nossa equipe antes do evento.',
    metric: 'Tirinha • Polaroid • 10x15 cm',
  },
  {
    id: 'qr-digital',
    number: '03',
    title: 'Digital na Hora (QR Code)',
    description: 'Os convidados baixam a foto no celular imediatamente para compartilhar nas redes sociais.',
    metric: 'Download imediato',
  },
  {
    id: 'specialized-team',
    number: '04',
    title: 'Equipe Especializada',
    description: 'Monitoria técnica dedicada acompanhando todo o evento para orientar poses e garantir fluidez.',
    metric: 'Monitor exclusivo',
  },
];

export interface EquipmentSpecCard {
  id: string;
  title: string;
  description: string;
}

export interface PrintFormatCard {
  id: 'tirinhas' | 'postal' | 'mosaico' | 'polaroid';
  number: string;
  title: string;
  description: string;
  badge: string;
}

export const EQUIPMENT_SPECS: EquipmentSpecCard[] = [
  {
    id: 'wood-totem',
    title: 'Totem Retrô em Madeira Freijó',
    description:
      'Design exclusivo em madeira natural com câmera e iluminação de estúdio que valoriza a decoração do evento.',
  },
  {
    id: 'unlimited-photos',
    title: 'Fotos Ilimitadas',
    description:
      'Cliques à vontade para todos os convidados durante toda a duração contratada da festa.',
  },
  {
    id: 'custom-10x15',
    title: 'Impressão 10x15 cm Sob Medida',
    description:
      'Escolha entre tirinhas clássicas (2 vias), foto única inteira, estilo polaroid ou mosaicos com várias poses.',
  },
  {
    id: 'digital-gifs',
    title: 'Digital na Hora + GIFs e Boomerangs',
    description:
      'Download imediato no celular via QR Code com opção de fotos, GIFs animados e Boomerangs para redes sociais.',
  },
];

export const PRINT_FORMAT_CARDS: PrintFormatCard[] = [
  {
    id: 'tirinhas',
    number: '01',
    title: 'Tirinhas Clássicas (2 Vias)',
    description:
      'Folha 10x15 cm dividida em duas tirinhas idênticas de 3 ou 4 poses — uma via fica com o convidado e a outra vai para os anfitriões ou livro de assinaturas.',
    badge: '3 ou 4 poses · Duas vias',
  },
  {
    id: 'postal',
    number: '02',
    title: 'Foto Única 10x15 cm (Estilo Postal)',
    description:
      'Uma fotografia ampla em alta definição ocupando toda a folha, ideal para retratos em grupo com moldura comemorativa.',
    badge: 'Folha inteira · Grupos',
  },
  {
    id: 'mosaico',
    number: '03',
    title: 'Mosaico / Colagem Multi-Poses',
    description:
      'Combinação criativa de 2, 3 ou 4 poses diferentes na mesma folha 10x15 cm com arte exclusiva do evento.',
    badge: '2, 3 ou 4 cliques · Colagem',
  },
  {
    id: 'polaroid',
    number: '04',
    title: 'Estilo Polaroid + Experiência Digital',
    description:
      'Moldura vintage com espaço para dedicatória e entrega digital instantânea via QR Code (incluindo GIFs e Boomerangs animados).',
    badge: 'Polaroid + GIFs & Boomerangs',
  },
];

export const EXPERIENCE_INCLUDES: string[] = [
  'Gabinete retrô em madeira freijó natural com frestas estilo veneziana sobre tripé preto.',
  'Câmera profissional com lente circular, flash metálico no topo e painel LED lateral de estúdio.',
  'Tela vertical touchscreen com visualização ao vivo e prévia instantânea das poses.',
  'Estação de impressão cúbica em madeira combinando com saída rápida em papel fotográfico 10x15 cm.',
  'Arte exclusiva do evento (tirinhas, postal, polaroid ou colagem) + QR Code para fotos, GIFs e Boomerangs.',
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'reel-1',
    tag: 'O Totem no Evento',
    title: 'Totem Retrô de Madeira iluminado à noite',
    caption: 'Design Retrô em Madeira que decora a festa',
    videoUrl:
      'https://res.cloudinary.com/jfhod9c2/video/upload/v1796614487/WhatsApp_Video_2026-12-06_at_18.33.05.mp4',
    posterImage: '/src/assets/images/reel_totem_evento_1796590362222.jpg',
    posterAlt: 'Totem Retrô de Madeira GoClick iluminado à noite com convidados e caixa impressora',
    duration: '0:18',
  },
  {
    id: 'reel-2',
    tag: 'Impressão na Hora',
    title: 'Tirinhas duplas 10x15 cm de 3 poses',
    caption: 'Impressão 10x15 cm em duas vias na hora',
    videoUrl:
      'https://res.cloudinary.com/jfhod9c2/video/upload/v1796614628/WhatsApp_Video_2026-12-06_at_18.46.38.mp4',
    posterImage: '/src/assets/images/reel_impressao_dupla_1796590362834.jpg',
    posterAlt: 'Convidados exibindo folha 10x15 cm com duas tirinhas idênticas de 3 poses',
    duration: '0:15',
  },
  {
    id: 'reel-3',
    tag: 'Bastidores & Diversão',
    title: 'Poses espontâneas diante da lente',
    caption: 'Diversão garantida para todas as idades',
    videoUrl:
      'https://res.cloudinary.com/jfhod9c2/video/upload/v1796614629/WhatsApp_Video_2026-12-06_at_18.02.44.mp4',
    posterImage: '/src/assets/images/reel_bastidores_poses_1796590364216.jpg',
    posterAlt: 'Convidados sorrindo e fazendo poses divertidas para o totem GoClick',
    duration: '0:22',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Reserva e Briefing',
    description:
      'Você escolhe a data e o local do evento, define a duração desejada e envia o tema ou a identidade visual.',
  },
  {
    number: '02',
    title: 'Arte das Fotos',
    description:
      'Desenvolvemos a arte exclusiva das suas fotos — com o monograma do evento e o layout de registro que você escolher — e deixamos a tela vertical touchscreen do totem totalmente personalizada com a identidade da sua festa.',
  },
  {
    number: '03',
    title: 'Operação Completa com 2 Monitores',
    description:
      'Montamos toda a estrutura — totem retrô de madeira, painel de LED e caixa impressora — com antecedência para tudo estar pronto antes da festa começar. Durante o evento, 2 operadores dedicados acompanham os registros, ajudam os convidados a soltarem a criatividade nas poses, garantem a fluidez da experiência e realizam aquele toque final que faz toda a diferença na entrega de cada lembrança.',
  },
  {
    number: '04',
    title: 'Recordação em Duas Vias',
    description:
      'Saem duas vias idênticas na hora (convidado + anfitriões), além de QR Code e galeria digital completa.',
  },
];

export const FRAME_TEMPLATES: FrameTemplate[] = [
  {
    id: 'weddings',
    category: 'Casamentos & Mini Weddings',
    shortLabel: 'Casamentos',
    eventTitle: 'Marina & Henrique',
    eventSubtitle: '14.11.2026',
    dateLabel: '14.11.26',
    themeBg: '#FFFFFF',
    themeText: '#0F0F0F',
    themeAccent: '#737373',
    borderColor: '#E5E7EB',
    photoImage: '/src/assets/images/event_wedding_1796589533656.jpg',
    caption: 'Monograma do casal no topo das duas tirinhas idênticas de 3 poses, em papel 10x15 cm.',
    guestbookNote: '1ª tirinha com o convidado · 2ª tirinha colada no livro de assinaturas dos noivos.',
  },
  {
    id: 'birthdays',
    category: '15 Anos & Aniversários',
    shortLabel: '15 Anos & Festas',
    eventTitle: 'Sofia XV',
    eventSubtitle: '22.08.2026',
    dateLabel: '22.08.26',
    themeBg: '#0F0F0F',
    themeText: '#FFFFFF',
    themeAccent: '#9E9E9E',
    borderColor: '#262626',
    photoImage: '/src/assets/images/event_birthday_1796589534992.jpg',
    caption: 'Moldura escura sofisticada com assinatura personalizada e 3 cliques sequenciais vibrantes.',
    guestbookNote: 'Duas tirinhas de 3 poses na hora para dividir com amigos ou guardar no álbum.',
  },
  {
    id: 'graduations',
    category: 'Formaturas',
    shortLabel: 'Formaturas',
    eventTitle: 'Medicina LXVIII',
    eventSubtitle: '19.12.2026',
    dateLabel: '19.12.26',
    themeBg: '#F7F8FA',
    themeText: '#0F0F0F',
    themeAccent: '#525252',
    borderColor: '#D1D5DB',
    photoImage: '/src/assets/images/event_graduation_1796589534549.jpg',
    caption: 'Brasão da turma no topo e 3 poses verticais com acabamento térmico que não desbota.',
    guestbookNote: 'Folha 10x15 cm dividida em duas tirinhas idênticas para formandos e familiares.',
  },
  {
    id: 'corporate',
    category: 'Eventos Corporativos & Ativações',
    shortLabel: 'Corporativo',
    eventTitle: 'Summit 2026',
    eventSubtitle: '03.10.2026',
    dateLabel: '03.10.26',
    themeBg: '#FFFFFF',
    themeText: '#0F0F0F',
    themeAccent: '#404040',
    borderColor: '#E5E7EB',
    photoImage: '/src/assets/images/event_corporate_1796589534870.jpg',
    caption: 'Logotipo da empresa em destaque com 3 cliques rápidos e compartilhamento via QR Code.',
    guestbookNote: 'Experiência interativa que fortalece a marca na festa e nas redes sociais.',
  },
];

export const EVENT_SEGMENTS: EventSegment[] = [
  {
    id: 'seg-casamentos',
    title: 'Casamentos',
    subtitle: 'Mini weddings e grandes recepções',
    description:
      'Madeira natural freijó que harmoniza com decorações clássicas ou rústicas e emociona os convidados.',
    image: '/src/assets/images/event_wedding_1796589533656.jpg',
    imageAlt: 'Noivos e convidados sorrindo com tirinhas impressas no casamento',
    highlight: 'Livro de assinaturas + 2 tirinhas',
  },
  {
    id: 'seg-aniversarios',
    title: 'Aniversários & 15 Anos',
    subtitle: 'Debutantes e celebrações privadas',
    description:
      'Entretenimento garantido que movimenta a pista e gera fotos de estúdio prontas para o Instagram.',
    image: '/src/assets/images/event_birthday_1796589534992.jpg',
    imageAlt: 'Jovens convidados comemorando em festa de 15 anos',
    highlight: '3 poses + QR Code na hora',
  },
  {
    id: 'seg-formaturas',
    title: 'Formaturas',
    subtitle: 'Bailes de gala e colações',
    description:
      'Registro espontâneo com amigos, turmas e familiares em altíssima qualidade, sem filas demoradas.',
    image: '/src/assets/images/event_graduation_1796589534549.jpg',
    imageAlt: 'Formandos sorrindo juntos segurando fotos impressas no baile',
    highlight: 'Impressão rápida em duas vias',
  },
  {
    id: 'seg-corporativo',
    title: 'Corporativo & Marcas',
    subtitle: 'Confraternizações, feiras e ativações',
    description:
      'Ativação interativa com monograma/logo da empresa na tirinha e tela vertical personalizada.',
    image: '/src/assets/images/event_corporate_1796589534870.jpg',
    imageAlt: 'Participantes de evento corporativo escaneando QR Code no totem fotográfico',
    highlight: 'Branding 100% customizado',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Camila & Rafael Mendes',
    role: 'Noivos · Casamento para 220 convidados',
    event: 'Teixeira de Freitas - BA',
    quote:
      'O totem em madeira natural combinou perfeitamente com a decoração do nosso casamento. A equipe chegou bem antes, o monitor foi atencioso e todos amaram levar uma tirinha de 3 poses e deixar a outra via no nosso livro.',
    metrics: '4 horas de evento',
  },
  {
    id: 'test-2',
    name: 'Renata Vasconcelos',
    role: 'Mãe da debutante · Festa de 15 Anos',
    event: 'Teixeira de Freitas e região',
    quote:
      'A iluminação do painel LED deixou as fotos perfeitas mesmo à noite. Os jovens não pararam de tirar fotos e baixar pelo QR Code para postar na hora. Serviço impecável do começo ao fim.',
    metrics: 'Download digital instantâneo',
  },
  {
    id: 'test-3',
    name: 'Lucas Ferreira',
    role: 'Coordenador de Eventos · Vértice Empresas',
    event: 'Convenção Regional · 300 convidados',
    quote:
      'Contratamos a GoClick para nossa confraternização e foi o ponto alto do evento. A estação de impressão em madeira ao lado do totem chamou atenção pelo capricho e pela velocidade das impressões.',
    metrics: 'Ativação corporativa · 5h contínuas',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'As fotos impressas em duas vias são realmente ilimitadas?',
    answer:
      'Sim. Durante todo o período contratado (3h, 4h, 5h ou mais), os convidados podem fotografar quantas vezes quiserem. Cada sessão de 3 poses imprime automaticamente uma folha 10x15 cm com duas tirinhas idênticas lado a lado, sem limite de cliques.',
  },
  {
    id: 'faq-2',
    question: 'E se o local do evento não tiver sinal de internet?',
    answer:
      'A captura e a impressão instantânea funcionam 100% offline na estação de impressão em madeira. Para o QR Code, utilizamos conexão móvel de contingência quando disponível e, de toda forma, entregamos a galeria completa em nuvem após o evento.',
  },
  {
    id: 'faq-3',
    question: 'Com quanto tempo de antecedência a equipe chega ao local?',
    answer:
      'Chegamos entre 1h30 e 2h antes do horário contratado para montar o Totem Retrô de Madeira, posicionar o painel LED lateral, calibrar o flash do topo e testar a estação de impressão antes da chegada dos convidados.',
  },
  {
    id: 'faq-4',
    question: 'Como funciona a criação da arte e monograma?',
    answer:
      'Após a reserva, você envia o convite, monograma, paleta ou logo da empresa. Criamos a arte personalizada no formato de impressão escolhido por você — seja em tirinhas, foto inteira, polaroid ou colagem — com a assinatura discreta da GoClick na margem, enviando para sua aprovação prévia.',
  },
  {
    id: 'faq-5',
    question: 'Qual a região de atendimento da GoClick?',
    answer:
      'Levamos a experiência GoClick para qualquer lugar, mediante consulta prévia para verificar disponibilidade de agenda e logística de deslocamento. Informe sua cidade no formulário abaixo para confirmarmos o atendimento e enviar sua cotação completa.',
  },
];
