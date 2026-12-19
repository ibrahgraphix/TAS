export type ServiceKey = 'website' | 'mobile-app' | 'web-system' | 'seo' | 'hosting' | 'domain';

export interface BilingualText {
  en: string;
  sw: string;
}

export interface ServiceItem {
  id: ServiceKey;
  icon: 'Globe' | 'Smartphone' | 'LayoutDashboard' | 'Search' | 'Server' | 'Link2';
  formServiceParam: 'website' | 'web-system' | 'mobile-app' | 'maintenance';
  title: BilingualText;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  included: {
    en: string[];
    sw: string[];
  };
  idealFor: BilingualText;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website',
    icon: 'Globe',
    formServiceParam: 'website',
    title: {
      en: 'Websites',
      sw: 'Tovuti',
    },
    shortDescription: {
      en: 'Modern, fast websites that look great on phones and computers and bring you more customers.',
      sw: 'Tujenge tovuti za kisasa, zinazoendana na simu na kompyuta, na zinazowavutia wateja wako.',
    },
    fullDescription: {
      en: 'We design and build responsive business websites, online stores, and portfolios that load quickly on Tanzanian mobile networks and make it easy for customers to reach you on WhatsApp or via quote forms.',
      sw: 'Tunabuni na kujenga tovuti za biashara, maduka ya mtandaoni, na kwingineko zinazoonekana vizuri kwenye simu na kompyuta, zenye kasi na zinazorahisisha wateja kuwasiliana nawe kupitia WhatsApp au fomu.',
    },
    included: {
      en: [
        'Mobile-first responsive design for phones, tablets, and desktops',
        'Clear service pages, inquiry forms, and direct WhatsApp integration',
        'On-page SEO foundations, clean URLs, and fast loading speeds',
        'Bilingual English and Swahili support when needed',
        'Launch handover and practical guidance for updating your content',
      ],
      sw: [
        'Muundo unaoendana na simu, kompyuta kibao, na kompyuta',
        'Kurasa zilizo wazi za huduma, fomu ya maombi, na muunganisho wa WhatsApp',
        'Misingi ya SEO, viungo safi, na kasi nzuri ya kupakia',
        'Msaada wa lugha mbili (Kiingereza na Kiswahili) unapohitajika',
        'Makabidhiano ya uzinduzi na mwongozo rahisi wa kusimamia maudhui yako',
      ],
    },
    idealFor: {
      en: 'Growing businesses, safari operators, restaurants, designers, retailers, schools, and local institutions.',
      sw: 'Biashara zinazokua, kampuni za utalii na safari, migahawa, wabunifu, maduka, shule, na taasisi za ndani.',
    },
  },
  {
    id: 'mobile-app',
    icon: 'Smartphone',
    formServiceParam: 'mobile-app',
    title: {
      en: 'Mobile Apps',
      sw: 'Programu za Simu',
    },
    shortDescription: {
      en: 'Android and iOS apps that streamline your work and increase your business efficiency.',
      sw: 'Programu za simu za Android na iOS, zinazorahisisha kazi na kuongeza ufanisi wa biashara yako.',
    },
    fullDescription: {
      en: 'When your customers or field staff need direct access from their phones, we build reliable Android and iOS applications connected cleanly to your backend systems and business workflows.',
      sw: 'Wakati wateja au wafanyakazi wako wanahitaji kufikia huduma moja kwa moja kupitia simu, tunajenga programu za Android na iOS zinazounganishwa vyema na mifumo yako ya kazi.',
    },
    included: {
      en: [
        'Android and iOS application planning, UI design, and development',
        'User authentication, profiles, and role-based access where required',
        'Real-time synchronization with web dashboards and databases',
        'Push notifications and offline-friendly handling for spotty connectivity',
        'App Store and Google Play build preparation and release support',
      ],
      sw: [
        'Upangaji, usanifu wa muonekano, na ujenzi wa programu za Android na iOS',
        'Uthibitishaji wa watumiaji, wasifu, na ruhusa kulingana na majukumu',
        'Muunganisho wa moja kwa moja na mifumo ya wavuti na hifadhidata',
        'Arifa za simu na utendaji mzuri hata mtandao unapokuwa dhaifu',
        'Maandalizi ya kuchapisha kwenye Google Play na App Store',
      ],
    },
    idealFor: {
      en: 'Service marketplaces, delivery teams, membership organizations, and companies digitizing field operations.',
      sw: 'Masoko ya huduma, timu za usambazaji, mashirika ya wanachama, na kampuni zinazoboresha kazi za nje.',
    },
  },
  {
    id: 'web-system',
    icon: 'LayoutDashboard',
    formServiceParam: 'web-system',
    title: {
      en: 'Web Systems',
      sw: 'Mifumo ya Wavuti',
    },
    shortDescription: {
      en: 'Custom web systems built around your business processes: management systems, CRM and more.',
      sw: 'Mifumo ya wavuti maalum kwa mahitaji ya biashara yako, ikiwemo mifumo ya usimamizi, CRM na zaidi.',
    },
    fullDescription: {
      en: 'Replace scattered spreadsheets and manual tracking with a structured web system built around how your business actually operates. Your business with a system, not chaos.',
      sw: 'Badilisha majedwali yaliyotawanyika na ufuatiliaji wa mikono kwa mfumo wa wavuti uliopangwa kulingana na namna biashara yako inavyofanya kazi. Biashara yako na mfumo, si chaos!',
    },
    included: {
      en: [
        'Custom management dashboards, booking engines, and CRM workflows',
        'Multi-user permissions and secure authentication for staff and clients',
        'Structured PostgreSQL database modeling and clean API architecture',
        'Automated notifications, inquiry routing, and exportable reports',
        'Responsive browser access from office computers and mobile phones',
      ],
      sw: [
        'Dashibodi za usimamizi, mifumo ya kuhifadhi nafasi, na CRM maalum',
        'Ruhusa za watumiaji wengi na usalama wa kuingia kwa wafanyakazi na wateja',
        'Usanifu bora wa hifadhidata ya PostgreSQL na API salama',
        'Arifa otomatiki, uelekezaji wa maombi, na ripoti zinazoweza kupakuliwa',
        'Ufikiaji kupitia kivinjari kwenye kompyuta za ofisi na simu',
      ],
    },
    idealFor: {
      en: 'Tour companies, supply-chain networks, institutions, wholesalers, clinics, and operational teams.',
      sw: 'Kampuni za utalii, mitandao ya usambazaji, taasisi, wauzaji wa jumla, na timu za uendeshaji.',
    },
  },
  {
    id: 'seo',
    icon: 'Search',
    formServiceParam: 'maintenance',
    title: {
      en: 'SEO',
      sw: 'SEO',
    },
    shortDescription: {
      en: 'Improve your visibility on Google and bring more customers to your business.',
      sw: 'Ongeza mwonekano wa tovuti yako kwenye Google na ulete wateja zaidi kwa biashara yako.',
    },
    fullDescription: {
      en: 'We optimize your site structure, page titles, metadata, speed, and local search signals so people searching in Tanzania and abroad can find your business more easily on Google.',
      sw: 'Tunaboresha muundo wa tovuti yako, vichwa vya kurasa, taarifa za utafutaji, kasi, na ishara za utafutaji wa ndani ili wateja wanaotafuta huduma zako Tanzania na nje wakupate kwa urahisi kwenye Google.',
    },
    included: {
      en: [
        'Technical SEO audit covering indexing, speed, and mobile usability',
        'Page titles, meta descriptions, canonical URLs, and heading hierarchy',
        'Structured data (Schema.org), XML sitemap, and robots.txt setup',
        'Open Graph social sharing previews for WhatsApp, Facebook, and Instagram',
        'Practical recommendations for ongoing local content improvements',
      ],
      sw: [
        'Ukaguzi wa kiufundi wa SEO kuhusu kasi, usajili wa Google, na matumizi ya simu',
        'Vichwa vya kurasa, maelezo ya meta, canonical URL, na mpangilio wa maandishi',
        'Schema.org, sitemap ya XML, na mipangilio sahihi ya robots.txt',
        'Muonekano mzuri wa viungo vinaposhirikiwa WhatsApp, Facebook, na Instagram',
        'Mapendekezo ya vitendo kwa ajili ya kuboresha maudhui ya biashara yako',
      ],
    },
    idealFor: {
      en: 'Existing websites that need better search visibility, clearer previews, and stronger local reach.',
      sw: 'Tovuti zilizopo zinazohitaji mwonekano bora zaidi kwenye Google na kufikia wateja wengi wa ndani.',
    },
  },
  {
    id: 'hosting',
    icon: 'Server',
    formServiceParam: 'maintenance',
    title: {
      en: 'Hosting',
      sw: 'Hosting',
    },
    shortDescription: {
      en: 'Reliable hosting on dependable servers with speed and strong security.',
      sw: 'Tuweke tovuti yako kwenye server za uhakika, zenye kasi na usalama wa hali ya juu.',
    },
    fullDescription: {
      en: 'We deploy and maintain your website or web system on dependable modern cloud infrastructure with HTTPS security, automated deployments, and responsive troubleshooting when you need help.',
      sw: 'Tunaweka na kusimamia tovuti au mfumo wako wa wavuti kwenye server za kisasa za uhakika zenye ulinzi wa HTTPS, masasisho ya haraka, na msaada wa kiufundi unapouhitaji.',
    },
    included: {
      en: [
        'Modern cloud hosting setup with global CDN speed',
        'Automatic SSL/HTTPS certificates for secure browsing',
        'Environment configuration and safe deployment pipelines',
        'Routine updates, uptime monitoring checks, and technical support',
        'Smooth migration from older slow hosting providers',
      ],
      sw: [
        'Usanidi wa hosting ya kisasa yenye kasi kupitia CDN',
        'Vyeti vya SSL/HTTPS otomatiki kwa usalama wa watumiaji',
        'Mpangilio salama wa mfumo na uwasilishaji wa masasisho',
        'Matengenezo ya mara kwa mara na msaada wa kiufundi',
        'Uhamisho laini kutoka kwa hosting ya zamani yenye kasi ndogo',
      ],
    },
    idealFor: {
      en: 'Businesses launching new websites or migrating away from unreliable, slow, or expiring servers.',
      sw: 'Biashara zinazozindua tovuti mpya au zinazotaka kuhama kutoka kwenye server zisizo na uhakika.',
    },
  },
  {
    id: 'domain',
    icon: 'Link2',
    formServiceParam: 'maintenance',
    title: {
      en: 'Domain Integration',
      sw: 'Uunganishaji wa Domain',
    },
    shortDescription: {
      en: 'We register your domain and connect it to your website or system, hassle-free.',
      sw: 'Sajili domain lako tuunganishe na tovuti au mfumo wako kwa urahisi.',
    },
    fullDescription: {
      en: 'Give your brand a clean, memorable web address (such as .com, .co.tz, or .tz). We handle registration guidance, DNS configuration, SSL verification, and email DNS records without technical headaches.',
      sw: 'Ipe biashara yako anwani safi na rahisi kukumbukwa mtandaoni (kama .com, .co.tz, au .tz). Tunakusaidia usajili, mipangilio ya DNS, SSL, na rekodi za barua pepe bila usumbufu wa kiufundi.',
    },
    included: {
      en: [
        'Domain availability guidance for .com, .co.tz, and business extensions',
        'Complete DNS setup (A, CNAME, TXT) connected cleanly to your hosting',
        'HTTPS/SSL activation and www-to-root canonical redirects',
        'Business email DNS verification (SPF, DKIM, DMARC) when needed',
        'Clean ownership under your business account with clear documentation',
      ],
      sw: [
        'Ushauri wa kuchagua domain sahihi (.com, .co.tz, na nyinginezo)',
        'Mpangilio kamili wa DNS (A, CNAME, TXT) uliounganishwa na hosting yako',
        'Uwezeshaji wa HTTPS/SSL na uelekezaji sahihi wa anwani',
        'Uthibitishaji wa DNS kwa barua pepe za biashara (SPF, DKIM, DMARC)',
        'Umiliki safi chini ya akaunti ya biashara yako pamoja na maelekezo',
      ],
    },
    idealFor: {
      en: 'Companies moving off temporary links or connecting an existing domain to a new website or system.',
      sw: 'Kampuni zinazohamia kutoka kwenye viungo vya muda kwenda kwenye domain rasmi ya biashara.',
    },
  },
];
