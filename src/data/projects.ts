import type { BilingualText } from './services';

export type ProjectCategory = 'web-system' | 'website' | 'e-commerce' | 'mobile-app';

export interface ProjectItem {
  slug: string;
  name: string;
  category: ProjectCategory;
  typeLabel: BilingualText;
  shortDescription: BilingualText;
  overview: BilingualText;
  challenge: BilingualText;
  features: {
    en: string[];
    sw: string[];
  };
  techStack: string[];
  /** Generated UI showcase preview; replace with real /public/projects/*.png screenshots when ready */
  screenshotUrl: string;
  /** Optional live URL — leave empty string if unknown */
  liveUrl?: string;
  featured?: boolean;
  accentColor: string;
  mockupDevice: 'laptop' | 'tablet' | 'phone' | 'dual';
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ujenzi-link',
    name: 'UjenziLink',
    category: 'web-system',
    typeLabel: {
      en: 'Web System',
      sw: 'Mfumo wa Wavuti',
    },
    shortDescription: {
      en: 'Construction supply-chain marketplace connecting verified construction suppliers, contractors and service providers.',
      sw: 'Soko la kidijitali la mnyororo wa ujenzi linalounganisha wasambazaji waliothibitishwa, wakandarasi na watoa huduma.',
    },
    overview: {
      en: 'UjenziLink brings Tanzania’s construction ecosystem into one structured web platform. Buyers can browse verified building material suppliers, explore contractor profiles, and submit sourcing requests cleanly instead of relying on fragmented phone calls.',
      sw: 'UjenziLink inaunganisha wadau wa sekta ya ujenzi katika mfumo mmoja wa wavuti uliopangwa. Wanunuzi wanaweza kutafuta wasambazaji waliothibitishwa wa vifaa vya ujenzi, kuona wakandarasi, na kutuma maombi ya vifaa kwa urahisi.',
    },
    challenge: {
      en: 'Sourcing reliable building materials and qualified contractors often involves disconnected contacts, unclear availability, and slow back-and-forth coordination across multiple suppliers.',
      sw: 'Kupata vifaa vya ujenzi vya uhakika na wakandarasi wenye sifa mara nyingi huhusisha mawasiliano yaliyotawanyika, taarifa zisizo kamili za upatikanaji, na ucheleweshaji wa uratibu.',
    },
    features: {
      en: [
        'Structured directory for verified building material suppliers and contractors',
        'Search and filtering by material category, location, and service type',
        'Project request workflows for submitting sourcing inquiries directly',
        'Dedicated workspace navigation for orders, saved suppliers, and bids',
        'Responsive interface designed for both office desktops and site phones',
      ],
      sw: [
        'Orodha iliyopangwa ya wasambazaji wa vifaa vya ujenzi na wakandarasi waliothibitishwa',
        'Utafutaji na uchujaji kulingana na aina ya vifaa, eneo, na huduma',
        'Mtiririko rahisi wa kutuma maombi ya vifaa na miradi',
        'Sehemu maalum za kusimamia oda, wasambazaji waliohifadhiwa, na zabuni',
        'Muundo unaofanya kazi vyema kwenye kompyuta za ofisi na simu za mkononi',
      ],
    },
    techStack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/ujenzi1.png',
    liveUrl: 'https://www.ujenzi-link.com/',
    featured: true,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'jessi-collections-store',
    name: 'Jessi Collections Store',
    category: 'e-commerce',
    typeLabel: {
      en: 'E-commerce Website',
      sw: 'Tovuti ya Biashara Mtandaoni',
    },
    shortDescription: {
      en: 'Online fashion store with product gallery, search and category filter.',
      sw: 'Duka la mtandaoni la mitindo lenye galari ya bidhaa, utafutaji na uchujaji wa kategoria.',
    },
    overview: {
      en: 'Jessi Collections Store gives a contemporary fashion brand a calm, mobile-friendly digital storefront. Shoppers can explore apparel and accessories visually, search quickly for items, and filter collections by category.',
      sw: 'Jessi Collections Store inatoa duka safi la mtandaoni linaloendana na simu kwa ajili ya biashara ya mitindo. Wateja wanaweza kuvinjari mavazi na vifaa vya urembo, kutafuta bidhaa haraka, na kuchuja kulingana na kategoria.',
    },
    challenge: {
      en: 'Selling fashion solely through social media feeds makes it hard for customers to browse available items, compare styles, or find specific categories without scrolling through older posts.',
      sw: 'Kuuza bidhaa za mitindo kupitia mitandao ya kijamii pekee hufanya iwe vigumu kwa wateja kuvinjari bidhaa zote zilizopo, kulinganisha mitindo, au kupata kategoria fulani kwa haraka.',
    },
    features: {
      en: [
        'Clean editorial storefront showcasing seasonal fashion collections',
        'Organized product gallery with clear imagery and concise pricing slots',
        'Fast product search and category filter controls',
        'Mobile-first shopping layout for effortless browsing on smartphones',
        'Direct inquiry and order handoff tailored for local customers',
      ],
      sw: [
        'Muonekano safi wa duka unaoonyesha mikusanyiko ya mitindo kwa mvuto',
        'Galari ya bidhaa iliyopangwa vizuri yenye picha angavu',
        'Utafutaji wa haraka wa bidhaa na uchujaji wa kategoria',
        'Muundo unaolenga simu kwa ajili ya kuvinjari kwa urahisi',
        'Mawasiliano ya moja kwa moja ya oda kwa wateja wa ndani',
      ],
    },
    techStack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/jessi1.png',
    liveUrl: 'https://jessi.co.tz/',
    featured: true,
    accentColor: '#009A4E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'tours-connect',
    name: 'Tours Connect',
    category: 'web-system',
    typeLabel: {
      en: 'Web System',
      sw: 'Mfumo wa Wavuti',
    },
    shortDescription: {
      en: 'Tours platform with local guides, secure payments and custom packages.',
      sw: 'Jukwaa la utalii lenye waongoza watalii wa ndani, malipo salama na vifurushi maalum.',
    },
    overview: {
      en: 'Tours Connect is a structured travel platform built to help visitors discover authentic Tanzanian experiences, connect with local guides, and organize custom tour itineraries through a clear digital workflow.',
      sw: 'Tours Connect ni jukwaa la utalii lililoundwa kusaidia wageni kugundua uzoefu halisi wa Tanzania, kuunganishwa na waongoza watalii wa ndani, na kupanga safari maalum kupitia mfumo safi wa kidijitali.',
    },
    challenge: {
      en: 'Travelers comparing Tanzanian tours often struggle to evaluate local guides, customize multi-day itineraries, and feel confident about booking and payment coordination.',
      sw: 'Watalii wanaolinganisha safari nchini Tanzania mara nyingi hupata ugumu kutathmini waongoza watalii wa ndani, kubinafsisha ratiba, na kuwa na uhakika katika mchakato wa kuhifadhi na kulipa.',
    },
    features: {
      en: [
        'Destination and tour package discovery with clean search controls',
        'Local guide coordination and custom itinerary planning support',
        'Structured booking and secure payment integration architecture',
        'Clear visual cards for mountain treks, safaris, and island trips',
        'Mobile-ready layout for travelers researching on the move',
      ],
      sw: [
        'Ugunduzi wa maeneo ya utalii na vifurushi kupitia utafutaji rahisi',
        'Uratibu wa waongoza watalii wa ndani na upangaji wa ratiba maalum',
        'Muundo wa kuhifadhi safari na muunganisho salama wa malipo',
        'Kadi zilizo wazi za safari za milima, mbuga, na visiwa',
        'Muundo unaofanya kazi vyema kwenye simu kwa wasafiri',
      ],
    },
    techStack: ['React', 'TypeScript', 'Supabase', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/Tour1.png',
    liveUrl: 'https://tourconnect-sepia.vercel.app/',
    featured: true,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'theonutra',
    name: 'Theonutra',
    category: 'mobile-app',
    typeLabel: {
      en: 'Mobile App',
      sw: 'Programu ya Simu',
    },
    shortDescription: {
      en: 'Full-stack mobile app powering Theonutra\u2019s product distribution and distributor network across East Africa.',
      sw: 'Programu ya simu ya mfumo kamili inayounga mkono usambazaji wa bidhaa na mtandao wa wasambazaji wa Theonutra kote Afrika Mashariki.',
    },
    overview: {
      en: 'Theonutra is a full-stack mobile application developed for Theonutra Company to support its product distribution and distributor network across East Africa. The system provides a centralized digital platform for managing distribution activities, customer orders, payment-related operations, distributor accounts, and business performance.',
      sw: 'Theonutra ni programu ya simu ya mfumo kamili iliyoundwa kwa kampuni ya Theonutra kusaidia usambazaji wa bidhaa na mtandao wa wasambazaji wake kote Afrika Mashariki. Mfumo huu unatoa jukwaa moja la kidijitali la kusimamia shughuli za usambazaji, oda za wateja, shughuli za malipo, akaunti za wasambazaji, na utendaji wa biashara.',
    },
    challenge: {
      en: 'Managing product distribution and distributor operations across multiple East African markets involved fragmented records, manual order tracking, and limited visibility into payments and business performance.',
      sw: 'Kusimamia usambazaji wa bidhaa na shughuli za wasambazaji katika masoko mengi ya Afrika Mashariki kulihusisha rekodi zilizotawanyika, ufuatiliaji wa oda kwa mikono, na mwonekano mdogo wa malipo na utendaji wa biashara.',
    },
    features: {
      en: [
        'Centralized platform for managing distribution activities across East Africa',
        'Customer order management with real-time tracking',
        'Payment-related operations and distributor account management',
        'Distributor network tools for onboarding and day-to-day operations',
        'Business performance reporting for management insights',
      ],
      sw: [
        'Jukwaa moja la kusimamia shughuli za usambazaji kote Afrika Mashariki',
        'Usimamizi wa oda za wateja ukiwa na ufuatiliaji wa papo hapo',
        'Shughuli za malipo na usimamizi wa akaunti za wasambazaji',
        'Zana za mtandao wa wasambazaji kwa usajili na shughuli za kila siku',
        'Ripoti za utendaji wa biashara kwa maarifa ya usimamizi',
      ],
    },
    techStack: ['React Native', 'Supabase', 'Node.js'],
    screenshotUrl: '/src/assets/images/Theoutra.jpeg',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'phone',
  },
  {
    slug: 'alibhai-points',
    name: 'Alibhai Points',
    category: 'mobile-app',
    typeLabel: {
      en: 'Mobile App',
      sw: 'Programu ya Simu',
    },
    shortDescription: {
      en: 'Full-stack customer loyalty app with a points-based rewards system, redemption, expiry handling and admin controls.',
      sw: 'Programu ya simu ya mfumo kamili ya uaminifu wa wateja yenye mfumo wa zawadi wa pointi, ukombozi, usimamizi wa muda wa kuisha na vidhibiti vya usimamizi.',
    },
    overview: {
      en: 'Alibhai Points is a full-stack customer loyalty application built to support customer rewards and loyalty operations. The platform provides a mobile interface for customers and an API layer for managing loyalty-related operations. It uses a points-based reward model in which customers accumulate points through purchases and can redeem eligible points. The system also includes point-expiry and customer-inactivity handling, administrative controls, and scheduled database processing.',
      sw: 'Alibhai Points ni programu ya mfumo kamili ya uaminifu wa wateja iliyoundwa kusaidia shughuli za zawadi na uaminifu wa wateja. Jukwaa hili linatoa kiolesura cha simu kwa wateja na safu ya API ya kusimamia shughuli za uaminifu. Linatumia-mfumo wa zawadi wa pointi ambapo wateja hukusanya pointi kupitia ununuzi na wanaweza kutumia pointi zinazofaa. Mfumo pia unajumuisha usimamizi wa kuisha kwa pointi na kutokuwa hai kwa wateja, vidhibiti vya usimamizi, na uchakataji wa hifadhidata uliopangwa.',
    },
    challenge: {
      en: 'Running a customer loyalty program requires tracking points accurately, handling expirations and inactive accounts, and giving administrators control — all while keeping the customer experience simple on mobile.',
      sw: 'Kuendesha programu ya uaminifu wa wateja kunahitaji ufuatiliaji sahihi wa pointi, kushughulikia kuisha kwa pointi na akaunti zisizo hai, na kumpa msimamizi udhibiti — huku ukiweka uzoefu wa mteja kuwa rahisi kwenye simu.',
    },
    features: {
      en: [
        'Mobile customer interface for viewing and redeeming loyalty points',
        'Points-based reward model earned through customer purchases',
        'Point expiry and customer inactivity handling',
        'Administrative controls for managing the loyalty program',
        'API layer with scheduled database processing for automation',
      ],
      sw: [
        'Kiolesura cha simu cha mteja cha kuona na kutumia pointi za uaminifu',
        'Mfumo wa zawadi wa pointi unaopatikana kupitia ununuzi wa wateja',
        'Usimamizi wa kuisha kwa pointi na kutokuwa hai kwa wateja',
        'Vidhibiti vya usimamizi vya kuendesha programu ya uaminifu',
        'Safu ya API yenye uchakataji wa hifadhidata uliopangwa kwa otomatiki',
      ],
    },
    techStack: ['React Native', 'Supabase', 'Node.js'],
    screenshotUrl: '/src/assets/images/AlibhaiPoints.jpeg',
    liveUrl: '',
    featured: false,
    accentColor: '#009A4E',
    mockupDevice: 'phone',
  },
  {
    slug: 'fashion-website',
    name: 'Fashion Website',
    category: 'website',
    typeLabel: {
      en: 'Website',
      sw: 'Tovuti',
    },
    shortDescription: {
      en: 'Elegant fashion designer portfolio showcasing collections, with consultation booking.',
      sw: 'Tovuti maridadi ya mbunifu wa mitindo inayoonyesha mikusanyiko, ikiwa na huduma ya kuhifadhi ushauri.',
    },
    overview: {
      en: 'Gaza Boe is a refined portfolio website for a fashion designer, giving garments, fabrics, and studio craftsmanship generous breathing room alongside an easy path for clients to book private consultations.',
      sw: 'Gaza Boe ni tovuti ya kwingineko ya mbunifu wa mitindo, inayoonyesha mavazi, vitambaa, na ubunifu wa studio kwa mpangilio wa kifahari pamoja na njia rahisi ya wateja kuweka miadi ya ushauri.',
    },
    challenge: {
      en: 'Creative designers need a calm, high-contrast digital showcase that lets their garments stand out without cluttered templates distracting prospective clients from booking a fitting.',
      sw: 'Wabunifu wa mitindo wanahitaji jukwaa tulivu linaloipa kazi zao nafasi ya kung’ara bila msongamano wa vipengele vinavyowavuruga wateja wanaotaka kuweka miadi.',
    },
    features: {
      en: [
        'Asymmetric editorial lookbook highlighting signature collections',
        'High-contrast gallery layout focused on silhouette and textile detail',
        'Simple consultation booking call-to-action for custom tailoring',
        'Fast loading image presentation optimized for mobile and desktop',
        'Minimal navigation keeping focus on the designer’s portfolio',
      ],
      sw: [
        'Mpangilio wa kisasa wa lookbook unaoangazia mikusanyiko mikuu',
        'Galari yenye utofauti mzuri unaoonyesha ubora wa vitambaa na ushonaji',
        'Kitufe rahisi cha kuweka miadi ya ushauri na vipimo maalum',
        'Uwasilishaji wa picha wenye kasi kwenye simu na kompyuta',
        'Urambazaji mfupi unaoweka umakini kwenye kazi za mbunifu',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/gaza1.png',
    liveUrl: 'https://gaza-boe.vercel.app/',
    featured: false,
    accentColor: '#0F1B17',
    mockupDevice: 'laptop',
  },
  {
    slug: 'pasho-tours-safaris',
    name: 'Pasho Tours & Safaris',
    category: 'website',
    typeLabel: {
      en: 'Tours & Safaris Website',
      sw: 'Tovuti ya Utalii na Safari',
    },
    shortDescription: {
      en: 'Showcases Tanzanian safari packages and travel experiences with WhatsApp booking.',
      sw: 'Inaonyesha vifurushi vya safari za Tanzania na uzoefu wa usafiri pamoja na uhifadhi wa WhatsApp.',
    },
    overview: {
      en: 'Pasho Tours & Safaris presents Tanzanian wildlife and coastal itineraries in a trustworthy, easy-to-scan website built to convert international and local inquiries directly into WhatsApp conversations.',
      sw: 'Pasho Tours & Safaris inawasilisha ratiba za safari za wanyamapori na fukwe za Tanzania katika tovuti ya kuaminika na rahisi kusoma, iliyojengwa kubadilisha maulizo ya wageni kuwa mazungumzo ya moja kwa moja kwenye WhatsApp.',
    },
    challenge: {
      en: 'Safari operators need to build trust rapidly with travelers browsing from abroad while offering a fast, personal inquiry channel directly on mobile.',
      sw: 'Waendeshaji wa safari wanahitaji kujenga imani haraka kwa wasafiri kutoka nje na ndani ya nchi huku wakitoa njia rahisi na ya haraka ya kuuliza kupitia simu.',
    },
    features: {
      en: [
        'Destination-focused hero showcasing Tanzania’s iconic landscapes',
        'Clear safari package cards covering wildlife circuits and Zanzibar',
        'Direct WhatsApp booking links for rapid itinerary discussions',
        'SEO-ready page structure designed for organic travel search',
        'Responsive design built for smooth browsing on every screen size',
      ],
      sw: [
        'Sehemu ya mwanzo inayovutia inayoonyesha mandhari ya kipekee ya Tanzania',
        'Kadi zilizo wazi za vifurushi vya safari na Zanzibar',
        'Viungo vya moja kwa moja vya WhatsApp kwa ajili ya kupanga ratiba haraka',
        'Muundo ulio tayari kwa SEO ili kupatikana kwenye utafutaji wa safari',
        'Muundo unaoendana na skrini za simu, kompyuta kibao, na kompyuta',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/Pasho1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#009A4E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'saheels-barbeque',
    name: "Saheel's Barbeque",
    category: 'website',
    typeLabel: {
      en: 'Restaurant Website',
      sw: 'Tovuti ya Mgahawa',
    },
    shortDescription: {
      en: 'Authentic East African BBQ restaurant site with dine-in, takeaway, delivery and drive-through info.',
      sw: 'Tovuti ya mgahawa halisi wa nyama choma wa Afrika Mashariki yenye taarifa za kula hapo, takeaway, delivery na drive-through.',
    },
    overview: {
      en: "Saheel's Barbeque brings the warmth of wood-fired East African BBQ online. Visitors can immediately see signature dishes and clearly understand how to order via dine-in, takeaway, delivery, or drive-through.",
      sw: "Saheel's Barbeque inaleta ladha halisi ya nyama choma ya Afrika Mashariki mtandaoni. Wageni wanaweza kuona vyakula vikuu na kuelewa mara moja jinsi ya kuagiza kwa dine-in, takeaway, delivery, au drive-through.",
    },
    challenge: {
      en: 'Hungry local customers searching on their phones want immediate access to service options, dishes, and contact channels without navigating complicated menus.',
      sw: 'Wateja wanaotafuta chakula kupitia simu wanahitaji taarifa za haraka kuhusu huduma zinazopatikana, vyakula, na njia za mawasiliano bila kupotea kwenye kurasa ngumu.',
    },
    features: {
      en: [
        'Appetizing hero presentation highlighting East African BBQ dishes',
        'Clear service sections for dine-in, takeaway, delivery, and drive-through',
        'Mobile-optimized layout for fast access while on the go',
        'Direct contact and location guidance for walk-in and pickup guests',
        'Fast static performance and clean semantic SEO structure',
      ],
      sw: [
        'Muonekano wa kuvutia unaoonyesha vyakula halisi vya nyama choma',
        'Sehemu zilizo wazi kwa dine-in, takeaway, delivery, na drive-through',
        'Muundo ulioboreshwa kwa simu kwa ufikiaji wa haraka',
        'Mawasiliano ya moja kwa moja kwa wateja wa kufika au kuchukua chakula',
        'Kasi ya juu na mpangilio safi wa SEO',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/Saheel1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'angelbert-stores',
    name: 'Angelbert Stores',
    category: 'e-commerce',
    typeLabel: {
      en: 'E-commerce Website',
      sw: 'Tovuti ya Biashara Mtandaoni',
    },
    shortDescription: {
      en: 'Interactive online catalog and store for Angelbert Stores, a leading provider of high-quality kitchenware and home utensils in Arusha — with WhatsApp ordering.',
      sw: 'Katalogi na duka la ANC la maingiliano kwa Angelbert Stores, mtoa mkuu wa vyombo vya jikoni na vifaa vya nyumbani vya ubora Arusha — ukiwa na kuagiza kupitia WhatsApp.',
    },
    overview: {
      en: 'Angelbert Stores needed a digital storefront that matches the quality of its products. The website lets customers browse categories, view detailed product information, and place orders directly through WhatsApp integration — a fast, familiar channel for local buyers.',
      sw: 'Angelbert Stores ilihitaji duka la mtandaoni linalolingana na ubora wa bidhaa zake. Tovuti inawaruhusu wateja kuvinjari makundi ya bidhaa, kuona maelezo ya kina, na kuagiza moja kwa moja kupitia muunganisho wa WhatsApp — njia ya haraka na inayofahamika kwa wanunuzi wa ndani.',
    },
    challenge: {
      en: 'A trusted kitchenware supplier in Arusha relied on manual order-taking, making it hard for customers to browse the full range of products or order conveniently outside business hours.',
      sw: 'Msambazaji anayeaminika wa vyombo vya jikoni Arusha alitegemea kupokea oda kwa njia za jadi, jambo lililofanya iwe vigumu kwa wateja kuvinjari bidhaa zote au kuagiza kwa urahisi nje ya masaa ya kazi.',
    },
    features: {
      en: [
        'Interactive product catalog organized by category with detailed product views',
        'Direct WhatsApp ordering so customers can purchase in a few taps',
        'Clean, mobile-friendly storefront designed for local shoppers',
        'Fast product browsing with search and category navigation',
        'Professional brand presentation that builds customer trust',
      ],
      sw: [
        'Katalogi ya bidhaa ya maingiliano iliyopangwa kwa makundi yenye maelezo ya kina ya kila bidhaa',
        'Kuagiza moja kwa moja kupitia WhatsApp ili wateja wawagonunue kwa mibofyo michache',
        'Muonekano safi na unaofanya kazi vyema kwenye simu kwa ajili ya wanunuzi wa ndani',
        'Uvinjari wa haraka wa bidhaa ukiwa na utafutaji na urambazaji wa makundi',
        'Uwasilishaji wa chapa unaojenga imani ya wateja',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/angelbert1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'mtaamarket',
    name: 'MtaaMarket Ecommerce App',
    category: 'web-system',
    typeLabel: {
      en: 'Web Application',
      sw: 'Programu ya Wavuti',
    },
    shortDescription: {
      en: 'Local marketplace connecting small sellers and nearby buyers through WhatsApp, with seller dashboards and admin management.',
      sw: 'Soko la mitaa linalounganisha wachuuzi wadogo na wanunuzi wa karibu kupitia WhatsApp, ukiwa na dashibodi za wauzaji na usimamizi wa msimamizi.',
    },
    overview: {
      en: 'MtaaMarket is a simple local marketplace that helps small sellers and nearby buyers connect using WhatsApp. Sellers sign up, add products, and manage their shop from an easy dashboard, while buyers browse products, visit seller shops, and contact sellers easily. An admin manages sellers, products, and categories.',
      sw: 'MtaaMarket ni soko rahisi la mitaa linalosaidia wachuuzi wadogo na wanunuzi wa karibu kuunganishwa kupitia WhatsApp. Wauzaji hujisajili, kuweka bidhaa, na kusimamia duka lao kutoka dashibodi rahisi, huku wanunuzi wakivinji bidhaa, kutembelea maduka ya wauzaji, na kuwasiliana nao kwa urahisi. Msimamizi husimamia wauzaji, bidhaa, na makundi.',
    },
    challenge: {
      en: 'Small sellers in local communities had no simple way to showcase products online or manage orders, while buyers struggled to discover nearby sellers without relying on scattered WhatsApp contacts.',
      sw: 'Wauzaji wadogo katika jamii za mitaa hawakuwa na njia rahisi ya kuonyesha bidhaa zao mtandaoni au kusimamia oda, wakati wanunuzi walipata ugumu kugundua wauzaji wa karibu bila kutegemea mawasiliano ya WhatsApp yaliyotawanyika.',
    },
    features: {
      en: [
        'Seller registration and self-service shop dashboard for managing products',
        'Buyer browsing of products and individual seller shops',
        'WhatsApp-based contact and ordering between buyers and sellers',
        'Admin panel for managing sellers, products, and categories',
        'Simple, friendly interface designed for small business users',
      ],
      sw: [
        'Usajili wa wauzaji na dashibodi rahisi ya kusimamia bidhaa za duka',
        'Uvinjari wa bidhaa na maduka binafsi ya wauzaji na wanunuzi',
        'Mawasiliano na kuagiza kupitia WhatsApp kati ya wanunuzi na wauzaji',
        'Jopo la msimamizi la kusimamia wauzaji, bidhaa, na makundi',
        'Muundo rahisi na unaofaa unaoundwa kwa watumiaji wadogo wa biashara',
      ],
    },
    techStack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/Mtaa1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#009A4E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'golden-fork-restaurant',
    name: 'Golden Fork Restaurant Website',
    category: 'website',
    typeLabel: {
      en: 'Restaurant Website',
      sw: 'Tovuti ya Mgahawa',
    },
    shortDescription: {
      en: 'Modern restaurant website featuring a dynamic menu display, online reservations, and a showcase of the restaurant\u2019s best dishes and ambiance.',
      sw: 'Tovuti ya kisasa ya mgahawa yenye orodha ya vyakula ya kisasa, kuhifadhi nafasi mtandaoni, na kuonyesha vyakula bora na mazingira ya mgahawa.',
    },
    overview: {
      en: 'Golden Fork Restaurant got a modern website that presents its menu dynamically, lets guests reserve tables online, and showcases the restaurant\u2019s signature dishes and ambiance to attract new diners.',
      sw: 'Mgahawa wa Golden Fork ulipata tovuti ya kisasa inayowasilisha orodha ya vyakula kwa mtindo wa kisasa, inaruhusu wageni kuhifadhi meza mtandaoni, na kuonyesha vyakula vikuu na mazingira ya mgahawa ili kuvutia wageni wapya.',
    },
    challenge: {
      en: 'The restaurant needed a professional online presence that could display a changing menu, accept reservations, and convey the dining experience before guests even arrive.',
      sw: 'Mgahawa ulihitaji uwepo rasmi mtandaoni ulioweza kuonyesha orodha inayobadilika ya vyakula, kupokea kuhifadhi nafasi, na kuonyesha uzoefu wa chakula kabla wageni hawajafika.',
    },
    features: {
      en: [
        'Dynamic menu display that is easy to update and browse',
        'Online table reservation flow for guests',
        'Showcase gallery of signature dishes and restaurant ambiance',
        'Mobile-friendly design for customers browsing on phones',
        'Clear contact and location information for easy visits',
      ],
      sw: [
        'Orodha ya vyakula ya kisasa inayoweza kusasishwa na kuvinjariwa kwa urahisi',
        'Mtiririko wa kuhifadhi meza mtandaoni kwa ajili ya wageni',
        'Galari ya kuonyesha vyakula vikuu na mazingira ya mgahawa',
        'Muundo unaofanya kazi vyema kwenye simu kwa wateja',
        'Taarifa zilizo wazi za mawasiliano na eneo kwa ajili ya kutembelea',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/fork1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'zayn-traders',
    name: 'Zayn Traders',
    category: 'e-commerce',
    typeLabel: {
      en: 'E-commerce Website',
      sw: 'Tovuti ya Biashara Mtandaoni',
    },
    shortDescription: {
      en: 'Premium business website for Zayn Traders, Arusha\u2019s destination for fine hotelware, kitchen utensils, home appliances and carpets — with WhatsApp ordering.',
      sw: 'Tovuti ya biashara ya kifahari kwa Zayn Traders, mahali pa Arusha pa vyombo vya hoteli, vifaa vya jikoni, vifaa vya nyumbani na zulia — ukiwa na kuagiza kupitia WhatsApp.',
    },
    overview: {
      en: 'Zayn Traders is a premium business website presenting a catalog of fine hotelware, kitchen utensils, home appliances, and elegant carpets for luxury lodges and private homes. WhatsApp ordering features make it easy for customers to inquire and purchase high-end goods.',
      sw: 'Zayn Traders ni tovuti ya biashara ya kifahari inayowasilisha katalogi ya vyombo vya hoteli, vifaa vya jikoni, vifaa vya nyumbani, na zulia za kifahari kwa ajili ya hoteli za kifahari na nyumba za kibinafsi. Vipengele vya kuagiza WhatsApp hurahisisha wateja kuuliza na kununua bidhaa za hali ya juu.',
    },
    challenge: {
      en: 'A premium goods supplier needed a website that communicates quality and exclusivity while still offering a simple way for lodge managers and homeowners to browse and order products.',
      sw: 'Msambazaji wa bidhaa za kifahari alihitaji tovuti inayowasilisha ubora na utofauti huku ikitoa njia rahisi kwa mameneja wa hoteli na wenye nyumba kuvinjari na kuagiza bidhaa.',
    },
    features: {
      en: [
        'Premium product catalog covering hotelware, kitchenware, appliances and carpets',
        'Elegant storefront design matching the luxury positioning of the brand',
        'WhatsApp ordering for direct and personal sales conversations',
        'Organized product categories for easy browsing by lodge and home needs',
        'Responsive layout optimized for desktop and mobile shoppers',
      ],
      sw: [
        'Katalogi ya bidhaa za kifahari zenye vyombo vya hoteli, vya jikoni, vifaa vya nyumbani na zulia',
        'Muonekano wa duka wa kifahari unaolingana na hadhi ya chapa',
        'Kuagiza kupitia WhatsApp kwa mazungumzo ya moja kwa moja ya mauzo',
        'Makundi ya bidhaa yaliyopangwa kwa urahisi wa kuvinjari kwa mahitaji ya hoteli na nyumba',
        'Mpangilio unaofanya kazi vyema kwenye kompyuta na simu',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/zayn1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#009A4E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'uzunguni-city-park',
    name: 'Uzunguni City Park Restaurant Website',
    category: 'web-system',
    typeLabel: {
      en: 'Web Application',
      sw: 'Programu ya Wavuti',
    },
    shortDescription: {
      en: 'Dynamic and user-friendly website for Uzunguni City Park Restaurant, highlighting the menu, location and special events.',
      sw: 'Tovuti ya kisasa na rahisi kutumia kwa mgahawa wa Uzunguni City Park, inayoonyesha orodha ya vyakula, eneo na matukio maalum.',
    },
    overview: {
      en: 'Uzunguni City Park Restaurant received a dynamic, user-friendly website that highlights the menu, location, and special events, offering customers a seamless browsing experience whether they are planning a visit or checking today\u2019s offerings.',
      sw: 'Mgahawa wa Uzunguni City Park ulipata tovuti ya kisasa na rahisi kutumia inayoonyesha orodha ya vyakula, eneo, na matukio maalum, ikiwapa wateja uzoefu mzuri wa kuvinjari katika kupanga ziara au kuangalia ofa za leo.',
    },
    challenge: {
      en: 'A busy city park restaurant needed a website that could keep guests informed about the menu and events while making it effortless to find the location and plan a visit.',
      sw: 'Mgahawa wenye shughuli nyingi katika bustani ya mjini ulihitaji tovuti inayoweza kuwaambia wageni kuhusu vyakula na matukio huku ikifanya iwe rahisi kupata eneo na kupanga ziara.',
    },
    features: {
      en: [
        'Prominent menu section that is easy to browse on any device',
        'Location and directions information for visitors',
        'Special events showcase to drive foot traffic',
        'Dynamic content layout that is simple for staff to update',
        'Seamless browsing experience across mobile and desktop',
      ],
      sw: [
        'Sehemu ya orodha ya vyakula inayojitokeza na kuvinjariwa kwa urahisi kwenye kifaa chochote',
        'Taarifa za eneo na mwongozo kwa ajili ya wageni',
        'Onyesho la matukio maalum la kuongeza wageni',
        'Mpangilio wa maudhui ya kisasa unaorafiki kusasishwa na wafanyakazi',
        'Uzoefu mzuri wa kuvinjari kwenye simu na kompyuta',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/uzunguni1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'green-valley-school',
    name: 'Green Valley School Website',
    category: 'website',
    typeLabel: {
      en: 'Website',
      sw: 'Tovuti',
    },
    shortDescription: {
      en: 'Dynamic and user-friendly website for Green Valley School, highlighting the school\u2019s profile, location and special events.',
      sw: 'Tovuti ya kisasa na rahisi kutumia kwa shule ya Green Valley, inayoonyesha wasifu wa shule, eneo na matukio maalum.',
    },
    overview: {
      en: 'Green Valley School got a dynamic, user-friendly website that presents the school\u2019s profile, location, and special events, giving parents and visitors a clear and welcoming window into school life.',
      sw: 'Shule ya Green Valley ilipata tovuti ya kisasa na rahisi kutumia inayowasilisha wasifu wa shule, eneo, na matukio maalum, ikiwapa wazazi na wageni dirisha lililo wazi na la kukaribisha maisha ya shule.',
    },
    challenge: {
      en: 'The school needed a professional website that could introduce its profile and facilities to prospective families while keeping parents updated on location details and events.',
      sw: 'Shule ilihitaji tovuti ya kitaalamu inayoweza kuanzisha wasifu na vifaa vyake kwa familia zinazowezekana huku ikiwahadithia wazazi kuhusu taarifa za eneo na matukio.',
    },
    features: {
      en: [
        'Clear school profile section introducing programs and facilities',
        'Location and contact details for easy visits and inquiries',
        'Special events section to keep the school community informed',
        'Welcoming, easy-to-navigate design for parents and students',
        'Responsive layout that works smoothly on phones and computers',
      ],
      sw: [
        'Sehemu iliyo wazi ya wasifu wa shule inayoanzisha programu na vifaa',
        'Taarifa za eneo na mawasiliano kwa urahisi wa kutembelea na kuuliza',
        'Sehemu ya matukio maalum ya kuwahadithia jumuiya ya shule',
        'Muundo wa kukaribisha na rahisi kuvinjari kwa wazazi na wanafunzi',
        'Mpangilio unaofanya kazi vyema kwenye simu na kompyuta',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/GreenValley1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#009A4E',
    mockupDevice: 'laptop',
  },
  {
    slug: 'ecoglow-store',
    name: 'EcoGlow',
    category: 'web-system',
    typeLabel: {
      en: 'Enterprise Software',
      sw: 'Programu ya Biashara',
    },
    shortDescription: {
      en: 'Frontend ecommerce website for selling solar-powered products, with easy product browsing, details and navigation.',
      sw: 'Tovuti ya biashara mtandaoni ya Linux ya kuuza bidhaa zinazotumia nishati ya jua, yenye uvinjari wa urahisi wa bidhaa, maelezo na urambazaji.',
    },
    overview: {
      en: 'EcoGlow is a clean, modern frontend website designed for selling solar-powered products. Users can browse products, view details, and navigate the store with ease — a professional, responsive ecommerce layout focused on usability and user experience.',
      sw: 'EcoGlow ni tovuti safi na ya kisasa ya Linux iliyoundwa kwa ajili ya kuuza bidhaa zinazotumia nishati ya jua. Watumiaji wanaweza kuvinjari bidhaa, kuona maelezo, na kuzunguka duka kwa urahisi — mpangilio wa biashara mtandaoni wa kitaalamu na unaofanya kazi vyema kwenye simu, unaolenga matumizi rahisi na uzoefu mzuri wa mtumiaji.',
    },
    challenge: {
      en: 'A solar products seller needed a simple but professional online storefront that makes it easy for customers to find and purchase products without a complicated shopping experience.',
      sw: 'Muuzaji wa bidhaa za nishati ya jua alihitaji duka rahisi lakini la kitaalamu mtandaoni linalofanya iwe rahisi kwa wateja kupata na kununua bidhaa bila uzoefu mgumu wa ununuzi.',
    },
    features: {
      en: [
        'Clean product browsing with clear categories and product details',
        'Modern, responsive layout optimized for all screen sizes',
        'Simple navigation designed for a smooth shopping experience',
        'Professional storefront presentation for solar-powered products',
        'Usability and UX-focused interface for easy purchasing',
      ],
      sw: [
        'Uvinjari wa bidhaa safi wenye makundi yaliyo wazi na maelezo ya bidhaa',
        'Mpangilio wa kisasa unaofanya kazi vyema kwenye skrini za ukubwa wowote',
        'Urambazaji rahisi ulioundwa kwa uzoefu mzuri wa ununuzi',
        'Uwasilishaji wa duka la kitaalamu la bidhaa za nishati ya jua',
        'Kiolesura kilicholengwa kwa matumizi rahisi na uzoefu mzuri wa mtumiaji',
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/src/assets/images/Glow1.png',
    liveUrl: '',
    featured: false,
    accentColor: '#0B3D2E',
    mockupDevice: 'laptop',
  },
];
