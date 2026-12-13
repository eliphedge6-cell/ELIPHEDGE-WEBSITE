export type PortfolioCategory =
  | 'All'
  | 'Brand Identity'
  | 'Fashion & Retail'
  | 'Outdoor & Print'
  | 'Digital & Fintech'
  | 'Events & Ministry';

export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  featured: boolean;
  mainImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  summary: string;
  overview: string;
  objectives: string[];
  toolsAndDisciplines: string[];
  outcomes: string;
  yearNote: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Brand Identity',
  'Fashion & Retail',
  'Outdoor & Print',
  'Digital & Fintech',
  'Events & Ministry',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'vexora-store-dress-beyond-limits',
    title: 'Vexora Store — "Dress Like You Belong"',
    client: 'Vexora Store',
    category: 'Brand Identity',
    featured: true,
    mainImage: '/assets/aistudio/Social_Media_design_for_VEXORA_e9dfa8de.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Social_Media_design_for_VEXORA_e9dfa8de.jfif',
        caption: 'Primary social campaign artwork featuring deep forest green & champagne gold styling.',
      },
    ],
    summary:
      'Executive menswear brand campaign pairing deep forest green tailoring, metallic accents, and crisp editorial typography.',
    overview:
      'Visual campaign direction for Vexora Store built around the positioning statement "Dress Beyond Limits." The composition balances clean corporate architectural backdrops with sculptural gold and chrome styling cues and multi-platform download/social callouts.',
    objectives: [
      'Position Vexora Store as a refined menswear destination for executive and formal styling',
      'Integrate app store badges, social handles, and QR scan-to-shop affordances cleanly',
      'Establish strong contrast between typography, subject silhouettes, and footer details',
    ],
    toolsAndDisciplines: ['Visual Brand Direction', 'Social Media Design', 'Typography & Layout', 'Composite Retouching'],
    outcomes: 'Delivered production-ready social campaign graphics optimized for digital discovery and mobile conversion.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'juremy-the-brand-3d-billboard-popup',
    title: 'Juremy The Brand — 3D Pop-Up Billboard',
    client: 'Juremy The Brand',
    category: 'Outdoor & Print',
    featured: true,
    mainImage: '/assets/aistudio/The_GIRLIESSS_OF_THE_CAPITAL_CITY___OUR_POP-UP__ed0b993a.jfif',
    gallery: [
      {
        src: '/assets/aistudio/The_GIRLIESSS_OF_THE_CAPITAL_CITY___OUR_POP-UP__ed0b993a.jfif',
        caption: 'Anamorphic 3D outdoor billboard visualization for Abuja in-store pop-up launch.',
      },
    ],
    summary:
      'High-impact 3D perspective outdoor billboard concept announcing Juremy The Brand’s Abuja pop-up experience.',
    overview:
      'Designed an interactive-feel 3D out-of-home (OOH) billboard visual for Juremy The Brand’s Wuye, Abuja pop-up event. The composition creates an illusion of depth where a brand model hands a shopping bag out of the billboard frame to a shopper below.',
    objectives: [
      'Generate excitement for the brand’s first in-store pop-up experience in Abuja',
      'Communicate event date, hours, and venue clearly within an eye-catching outdoor visual',
      'Blend editorial fashion elegance with memorable spatial storytelling',
    ],
    toolsAndDisciplines: ['3D Billboard Mockup Composition', 'Outdoor Advertising Design', 'Event Branding'],
    outcomes: 'Created a shareable launch visual built to stand out across social feeds and promotional announcements.',
    yearNote: '2026 Campaign',
  },
  {
    slug: 'fintech-mobile-transfers-campaign',
    title: 'Fintech Mobile Transfers — Social Series',
    client: 'Financial Technology Campaign',
    category: 'Digital & Fintech',
    featured: true,
    mainImage: '/assets/aistudio/Explored_a_social_media_direction_for_a_modern__1de6e028.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Explored_a_social_media_direction_for_a_modern__1de6e028.jfif',
        caption: 'Multi-artboard Photoshop campaign system exploring vibrant green fintech storytelling.',
      },
    ],
    summary:
      'Cohesive multi-artboard fintech social media direction highlighting instant mobile transfers and modern lifestyle utility.',
    overview:
      'Explored a scalable social media design system for a modern digital payments brand. Across linked artboards—featuring headlines such as "Transfers that move at the speed of your hustle", "Weekend Transfers", and "Money looks better in motion"—the system pairs energetic emerald greens with clean 3D UI motifs.',
    objectives: [
      'Build a repeatable visual template across multiple fintech campaign themes',
      'Make digital payment speed and convenience visually tangible and relatable',
      'Maintain consistent footer contact bars and mobile app callouts across every slide',
    ],
    toolsAndDisciplines: ['Adobe Photoshop', 'Social Campaign Systems', 'Fintech Visual Storytelling', 'UI Motif Integration'],
    outcomes: 'Produced a modular multi-frame social campaign architecture ready for ongoing product marketing.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'zoe-kulture-collection-editorial',
    title: 'Zoe Kulture Collection — Four-Part Series',
    client: 'Zoe Kulture Collection',
    category: 'Fashion & Retail',
    featured: true,
    mainImage: '/assets/aistudio/Social_media_designs_for_Zoe_couture__0153fed1.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Social_media_designs_for_Zoe_couture__0153fed1.jfif',
        caption: 'Four-panel cohesive brand suite: Elegance Redefined, Check Cleared, Footwears & Stitched With Grace.',
      },
    ],
    summary:
      'Warm caramel-and-ivory luxury menswear and footwear social media suite combining editorial grids and clean QR commerce.',
    overview:
      'A four-poster brand suite crafted for Zoe Kulture Collection ("Fashion, Lifestyle, Spirit, Excellence"). Each frame explores a distinct visual layout—product grid callouts, overhead lifestyle framing, angled print-wrap footwear presentation, and bespoke suit tailoring—unified by consistent warm earth tones and QR contact footers.',
    objectives: [
      'Showcase suits, leather bags, shoes, and menswear accessories with luxury editorial poise',
      'Maintain strong brand recognition across four varied layout structures',
      'Simplify customer ordering via integrated social handles, phone number, and QR codes',
    ],
    toolsAndDisciplines: ['Editorial Layout Design', 'Fashion Social Media Direction', 'Brand Consistency', 'Print & Digital Prep'],
    outcomes: 'Delivered a versatile four-poster campaign kit elevating brand perception across social channels.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'fine-paintings-and-interiors-profile',
    title: 'Fine Paintings & Interiors — Brand Profile',
    client: 'Fine Paintings and Interiors',
    category: 'Brand Identity',
    featured: true,
    mainImage: '/assets/aistudio/Ai_go_tear_ACL_jor______flyerdesign__9f6fa6fe.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Ai_go_tear_ACL_jor______flyerdesign__9f6fa6fe.jfif',
        caption: 'Corporate interior design capability flyer featuring numbered service pillars and project gallery.',
      },
    ],
    summary:
      'Structured corporate capability flyer presenting luxury interior design expertise, project thumbnails, and direct contact.',
    overview:
      'Designed an executive promotional profile for Fine Paintings and Interiors ("Precision In Execution, Excellence In Delivery"). The top hero frames architectural luxury, while the structured lower grid presents four numbered core services, design principles, an interior showcase strip, and WhatsApp QR contact.',
    objectives: [
      'Communicate architectural credibility and residential/commercial interior capabilities at a glance',
      'Balance bold hero display typography with clean, scannable service numbering (01–04)',
      'Provide immediate multi-channel contact options including phone, social links, and QR code',
    ],
    toolsAndDisciplines: ['Corporate Flyer Design', 'Information Architecture', 'Visual Hierarchy', 'Brand Presentation'],
    outcomes: 'Produced a high-clarity company profile flyer suitable for both digital distribution and print.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'luxe-threads-global-drip-campaign',
    title: 'Luxe Threads — "Naija Style, Global Drip"',
    client: 'Luxe Threads',
    category: 'Fashion & Retail',
    featured: true,
    mainImage: '/assets/aistudio/Recently_worked_on_a_social_media_design_package__e6555225.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Recently_worked_on_a_social_media_design_package__e6555225.jfif',
        caption: 'Multi-poster social media package unified by signature orange kinetic ribbon motif.',
      },
    ],
    summary:
      'Cohesive multi-poster fashion social package anchored by a flowing burnt-orange ribbon and warm editorial cream canvas.',
    overview:
      'Developed a comprehensive social media design package for Luxe Threads (Lekki Phase 1, Lagos). A dynamic burnt-orange wave ties together five distinct product and lifestyle scenes—from contemporary campus fits to couple styling and traditional Nigerian menswear.',
    objectives: [
      'Unify diverse product lines under one unmistakable visual signature',
      'Pair relatable Nigerian fashion copywriting with crisp modern layout pacing',
      'Include clear location and social ordering callouts on every creative',
    ],
    toolsAndDisciplines: ['Campaign System Design', 'Brand Identity Extension', 'Social Commerce Graphics'],
    outcomes: 'Delivered a multi-post campaign pack built for continuous feed storytelling.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'adorned-by-mercy-december-sales',
    title: 'Adorned By Mercy — December Sales',
    client: 'Adorned By Mercy',
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/Adorned_By_Mercy_December_Sales_5a404d7a.png',
    gallery: [
      {
        src: '/assets/aistudio/Adorned_By_Mercy_December_Sales_5a404d7a.png',
        caption: 'Dual-model boutique showroom visual with curated rack backdrop and burgundy accents.',
      },
      {
        src: '/assets/aistudio/Gemini_Generated_Image_yewkw3yewkw3yewk_43120034.jpeg',
        caption: 'Companion branded shopping-bag visual for solo womenswear promotion.',
      },
    ],
    summary:
      'Two-part seasonal retail campaign for Adorned By Mercy combining modest elegance with high-visibility holiday callouts.',
    overview:
      'Created a dual-creative December Sales campaign for Adorned By Mercy ("Modest Styling With Elegance"). Both flyers maintain cohesive burgundy-and-ivory typography, branded shopping bag integration, and clear WhatsApp/Instagram ordering bars.',
    objectives: [
      'Drive seasonal December retail inquiries across menswear and womenswear lines',
      'Feature the Adorned By Mercy logo prominently on in-scene shopping collateral',
      'Keep CTA buttons and contact handles unmistakable at mobile viewing sizes',
    ],
    toolsAndDisciplines: ['Retail Promotional Design', 'Composite Branding', 'Seasonal Campaign Art Direction'],
    outcomes: 'Delivered two coordinated promotional creatives for holiday social rollouts.',
    yearNote: 'Seasonal Campaign',
  },
  {
    slug: 'cozy-autos-dream-car-poster',
    title: 'Cozy Autos — "Get Your Dream Car"',
    client: 'Cozy Autos',
    category: 'Outdoor & Print',
    featured: false,
    mainImage: '/assets/aistudio/Cozy_Autos_poster_flyer_design_4fa62f54.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Cozy_Autos_poster_flyer_design_4fa62f54.jfif',
        caption: 'Automotive dealership promotional poster with vehicle lineup and QR contact badge.',
      },
    ],
    summary:
      'Sleek automotive dealership promotional poster showcasing a multi-vehicle lineup, trust pillars, and instant QR contact.',
    overview:
      'Crafted an automotive marketing flyer for Cozy Autos centered on trust and transparency. A receding perspective lineup of modern sedans anchors the lower frame beneath bold cyan-and-white headline typography and a high-contrast contact bar.',
    objectives: [
      'Communicate dealership reliability ("Trusted | Reliable | Transparent") immediately',
      'Display diverse inventory quality in one crisp composite visual',
      'Provide fast phone, email, and QR code lead capture',
    ],
    toolsAndDisciplines: ['Commercial Poster Design', 'Automotive Retouching', 'Lead-Generation Layout'],
    outcomes: 'Delivered a print-and-digital promotional poster tailored for dealership marketing.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'dcateur-creative-agency-profile',
    title: "D'cateur — Multi-Discipline Creative Poster",
    client: "Mr D'cateur",
    category: 'Brand Identity',
    featured: false,
    mainImage: '/assets/aistudio/Let_s_dominate_Asaba__let_s_subdue_Asaba__Let_s__8b0ebb0c.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Let_s_dominate_Asaba__let_s_subdue_Asaba__Let_s__8b0ebb0c.jfif',
        caption: 'Stacked editorial card composition highlighting Cinematographer, Social Media Organiser & Content Marketer roles.',
      },
    ],
    summary:
      'Bold monochrome-and-crimson personal brand poster spotlighting three creative disciplines in a layered card layout.',
    overview:
      'Designed an expressive personal brand showcase for creative strategist D’cateur. Using three stacked angled cards—white, black, and deep crimson—along a subtle textured paper canvas, the piece highlights Cinematography, Social Media Organization, and Content Marketing with distinct portrait framing.',
    objectives: [
      'Present multiple creative service pillars within a single memorable portrait poster',
      'Use bold typographic hierarchy and colour blocking to separate each specialization',
      'Capture an energetic, confident creative director personality',
    ],
    toolsAndDisciplines: ['Personal Brand Design', 'Portrait Masking & Grading', 'Editorial Typography'],
    outcomes: 'Produced a standout personal positioning graphic for social media and client outreach.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'maris-cover-september-anniversary',
    title: "Mari's Cover — Flow Into September",
    client: "Mari's Cover",
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/BRAND_DESIGN__SOCIAL_MEDIA_DESIGN__NEW_MONTH_FLYER_772f902d.jfif',
    gallery: [
      {
        src: '/assets/aistudio/BRAND_DESIGN__SOCIAL_MEDIA_DESIGN__NEW_MONTH_FLYER_772f902d.jfif',
        caption: 'New month & anniversary boutique showcase with custom architectural display stage.',
      },
    ],
    summary:
      'Refined new-month and anniversary announcement for modest fashion label Mari’s Cover in deep wine and soft blush tones.',
    overview:
      'Created a boutique stage-inspired new-month flyer celebrating Mari’s Cover’s anniversary month. Three dressed mannequins and curated millinery shelves sit on a stepped burgundy plinth against a subtly watermarked brand backdrop.',
    objectives: [
      'Celebrate a new month and brand anniversary in an elevated, feminine aesthetic',
      'Showcase both structured modest dresses and coordinated fascinators/headpieces',
      'Drive anticipation with clear Lagos boutique contact details',
    ],
    toolsAndDisciplines: ['Boutique Campaign Design', 'Stage Set Composition', 'Brand Visual Storytelling'],
    outcomes: 'Delivered a flagship new-month teaser graphic aligned with modest luxury positioning.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'teekat-wears-made-to-stand-out',
    title: 'Teekat Wears — "Made to Stand Out"',
    client: 'Teekat Wears',
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/1043779651159700316_93749e05.jfif',
    gallery: [
      {
        src: '/assets/aistudio/1043779651159700316_93749e05.jfif',
        caption: 'Streetwear arrival announcement featuring sculptural chrome mannequins and callout tags.',
      },
    ],
    summary:
      'Vibrant streetwear launch flyer using sculptural chrome-head mannequins, dashed callout lines, and violet accents.',
    overview:
      'Designed an energetic new-arrivals social poster for Lagos streetwear brand Teekat Wears. The layout contrasts crisp white negative space with bold violet display lettering and stylized pointer callouts highlighting Confidence and Elegance.',
    objectives: [
      'Announce fresh streetwear arrivals with youthful, fashion-forward energy',
      'Draw focus to garment textures and structured outerwear silhouettes',
      'Feature Instagram, WhatsApp, and Lagos location badges cleanly in the footer',
    ],
    toolsAndDisciplines: ['Fashion Flyer Design', 'Social Media Creative', 'Visual Callout Styling'],
    outcomes: 'Created an eye-catching product drop flyer ready for Instagram and WhatsApp broadcast.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'deluxe-trendy-fits-wardrobe',
    title: 'Deluxe Trendy Fits — "Upgrade Your Wardrobe"',
    client: 'Deluxe Trendy Fits',
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/919086236494286533_0a32a923.jfif',
    gallery: [
      {
        src: '/assets/aistudio/919086236494286533_0a32a923.jfif',
        caption: 'Dual-look retail promo with clean garment rack backdrop and structured product list.',
      },
    ],
    summary:
      'Clean retail fashion poster balancing sharp menswear and womenswear styling with clear product-category highlights.',
    overview:
      'Produced a conversion-oriented retail flyer for Deluxe Trendy Fits ("Luxury redefined in every fit"). The design pairs high-gloss black mannequins in formal and evening attire with an organized bullet list of core offerings and an unmistakable Order Now badge.',
    objectives: [
      'Highlight everyday luxury offerings alongside custom tees, caps, and personal shopping',
      'Present both men’s and women’s styling symmetrically around a studio rack',
      'Provide clear Instagram and WhatsApp ordering touchpoints',
    ],
    toolsAndDisciplines: ['E-Commerce Graphic Design', 'Product Positioning Layout', 'Typography'],
    outcomes: 'Delivered a polished social commerce flyer built for direct WhatsApp conversion.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'tifex-luxury-store-style-cart',
    title: 'Tifex Luxury Store — "Fill Your Style Cart"',
    client: 'Tifex Luxury Store',
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/FASHION_SOCIAL_MEDIA_FLYER_1c9529af.jfif',
    gallery: [
      {
        src: '/assets/aistudio/FASHION_SOCIAL_MEDIA_FLYER_1c9529af.jfif',
        caption: 'Dynamic perspective shopping-cart fashion promotional artwork.',
      },
    ],
    summary:
      'Dynamic perspective retail flyer pairing warm amber geometric flooring with crisp editorial shopping-cart storytelling.',
    overview:
      'Crafted an engaging e-commerce promotional visual for Tifex Luxury Store (`www.tifexluxurystore.com`). Diagonal checker tiles create forward motion beneath a styled shopper pushing a gift-filled cart, paired with bold tilted headline typography.',
    objectives: [
      'Direct traffic to both the online web store and WhatsApp ordering line',
      'Create playful movement without sacrificing high-end boutique polish',
      'Feature brand crest, website URL, and Instagram handle clearly',
    ],
    toolsAndDisciplines: ['E-Commerce Campaign Design', 'Perspective Composite', 'Retail Typography'],
    outcomes: 'Produced a high-energy social advertisement linking physical style appeal to web checkout.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'pearly-collections-everyday-wardrobe',
    title: 'Pearly Collections — "The Everyday Wardrobe"',
    client: 'Pearly Collections',
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/Cloth_brand_design_59b8ab52.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Cloth_brand_design_59b8ab52.jfif',
        caption: 'Minimalist apparel rack flyer in plum and soft blush tones.',
      },
    ],
    summary:
      'Clean apparel showcase emphasizing variety and everyday elegance on a crisp plum-and-blush colour system.',
    overview:
      'Designed an apparel catalogue flyer for Pearly Collections ("Dress your story, One Outfit at a time"). A colourful row of pressed shirts spans the centre frame, anchored by a deep plum curved footer and tactile Shop Now ribbon.',
    objectives: [
      'Showcase garment variety cleanly in a single glance',
      'Keep brand monogram, tagline, and contact line balanced across top and bottom',
    ],
    toolsAndDisciplines: ['Apparel Graphic Design', 'Colour Harmony', 'Social Promo Layout'],
    outcomes: 'Delivered a crisp social promotional asset tailored for boutique clothing retail.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'mimis-clothing-were-open',
    title: "Mimi's Clothing — Grand Opening Flyer",
    client: "Mimi's Clothing",
    category: 'Fashion & Retail',
    featured: false,
    mainImage: '/assets/aistudio/everything_Clothing_d39fc21d.jfif',
    gallery: [
      {
        src: '/assets/aistudio/everything_Clothing_d39fc21d.jfif',
        caption: 'High-contrast crimson retail announcement celebrating boutique opening.',
      },
    ],
    summary:
      'Vibrant boutique launch announcement featuring expressive photography, bold display type, and a clean contact pill.',
    overview:
      'Created a bold launch flyer for Mimi’s Clothing ("Elegance, Confidence and Trendy"). Deep crimson gradients frame oversized white "We’re Open" typography overlapping a joyful shopper holding colourful bags.',
    objectives: [
      'Announce store availability immediately with unmistakable headline scale',
      'Highlight direct phone and Instagram details in a high-contrast white footer bar',
    ],
    toolsAndDisciplines: ['Retail Launch Creative', 'Photo Integration', 'High-Contrast Typography'],
    outcomes: 'Produced an immediately legible launch flyer for social feeds and status updates.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'stadium-baptist-21-days-fasting-series',
    title: 'Stadium Baptist Church — 21 Days & Grand Finale',
    client: 'Stadium Baptist Church, Ogbomoso',
    category: 'Events & Ministry',
    featured: true,
    mainImage: '/assets/aistudio/Grand_Finale_Church_Event_Road_Poster_3de38970.png',
    gallery: [
      {
        src: '/assets/aistudio/Grand_Finale_Church_Event_Road_Poster_3de38970.png',
        caption: '4 Days Left Countdown — Transit bus wrap visualization for Grand Finale.',
      },
      {
        src: '/assets/aistudio/STADIUM_8d74050e.jpg',
        caption: 'At The Throne — Road countdown variant with royal crimson & gold motif.',
      },
      {
        src: '/assets/aistudio/926562685_4655347108125064_512629604333890466_n_8db6bdf9.jfif',
        caption: 'Primary 21 Days Fasting & Prayer announcement banner ("At The Throne").',
      },
      {
        src: '/assets/aistudio/Black_White_and_Neon_Blue_Bold_Service_Sunday_YouTube_Thumbnail_b0baaa0c.jpg',
        caption: 'Grand Finale horizontal banner & livestream thumbnail featuring monochrome speaker portrait.',
      },
    ],
    summary:
      'Four-piece multi-format church campaign spanning main theme banners, livestream thumbnails, and realistic transit-bus countdown posters.',
    overview:
      'Designed an integrated communications campaign for Stadium Baptist Church Ogbomoso (Champions Assembly) for its 2026 "21 Days Fasting and Prayer: At The Throne (Ni Ibi Ite)" program. The suite progresses from the primary announcement to high-urgency road-bus countdowns and the Grand Finale service banner.',
    objectives: [
      'Maintain unified branding ("At The Throne" 3D typography, church crest, venue & dates) across 4 formats',
      'Create compelling countdown momentum leading into the December 13, 2026 Grand Finale',
      'Adapt layouts cleanly for widescreen projection/YouTube and portrait social sharing',
    ],
    toolsAndDisciplines: ['Event Campaign System', '3D Title Styling', 'Vehicle Wrap Mockup', 'Ministry Communications'],
    outcomes: 'Delivered a complete multi-phase promotional toolkit supporting congregation mobilization.',
    yearNote: '2026 Campaign',
  },
  {
    slug: 'stadium-baptist-christmas-carol-service',
    title: 'Stadium Baptist Church — Christmas Carol',
    client: 'Stadium Baptist Church, Ogbomoso',
    category: 'Events & Ministry',
    featured: false,
    mainImage: '/assets/aistudio/CHRISTMAS_FLYER_5e6b2766.jpg',
    gallery: [
      {
        src: '/assets/aistudio/CHRISTMAS_FLYER_5e6b2766.jpg',
        caption: 'Festive Christmas Carol Service flyer with script lettering, dress code & program highlights.',
      },
    ],
    summary:
      'Festive community invitation flyer pairing metallic crimson calligraphy with crisp emerald-and-gold seasonal framing.',
    overview:
      'Created the December 20, 2026 Christmas Carol Service invitation for Stadium Baptist Church Ogbomoso. Clear service timing, venue address, dress code instructions, and a structured emerald program card ensure every detail is readable at a glance.',
    objectives: [
      'Balance rich festive ornamentation with crystal-clear date, time, and dress code info',
      'Feature church identity and multi-platform social handles seamlessly',
    ],
    toolsAndDisciplines: ['Event Poster Design', 'Calligraphic Display Integration', 'Print & Social Adaptation'],
    outcomes: 'Delivered a joyful, well-structured seasonal service invitation.',
    yearNote: '2026 Event',
  },
  {
    slug: 'stadium-baptist-digital-broadcast-series',
    title: 'Stadium Baptist Church — Digital Broadcast & Welcome',
    client: 'Stadium Baptist Church, Ogbomoso',
    category: 'Events & Ministry',
    featured: false,
    mainImage: '/assets/aistudio/EEE_cce9187f.jpg',
    gallery: [
      {
        src: '/assets/aistudio/EEE_cce9187f.jpg',
        caption: '"Welcome to Church" tactile kraft-envelope photo contact sheet collage.',
      },
      {
        src: '/assets/aistudio/FOLLOW_US_ON_YOUTUBE_3f0de14a.jpg',
        caption: 'YouTube Live & channel subscription promotion card.',
      },
      {
        src: '/assets/aistudio/JOIN_US_ONLINE_15662543.jpg',
        caption: 'Facebook Live handheld smartphone broadcast invitation.',
      },
    ],
    summary:
      'Three-piece community engagement suite covering a tactile Polaroid welcome collage plus YouTube and Facebook Live promos.',
    overview:
      'Built a relatable digital outreach package for Stadium Baptist Church Ogbomoso. The series includes a warm "Welcome to Church" kraft-envelope contact sheet showcasing congregation moments alongside direct handheld UI promos guiding members to YouTube (`@stadiumbco`) and Facebook livestreams.',
    objectives: [
      'Make online viewers and first-time visitors feel genuinely welcomed into community life',
      'Provide unmistakable visual walkthroughs for finding the church’s live channels',
    ],
    toolsAndDisciplines: ['Community Engagement Design', 'Photo Collage Art Direction', 'UI Mockup Integration'],
    outcomes: 'Equipped the media team with reusable digital welcome and broadcast promotional templates.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'cjc-family-purpose-beyond-talent',
    title: 'CJC Family — "Purpose Beyond Talent"',
    client: 'CJC Family (Kampala)',
    category: 'Events & Ministry',
    featured: false,
    mainImage: '/assets/aistudio/Purpose_Beyond_Talent_ba88a1ae.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Purpose_Beyond_Talent_ba88a1ae.jfif',
        caption: 'Golden-hour architectural stairway poster for Kampala youth empowerment gathering.',
      },
    ],
    summary:
      'Cinematic golden-hour conference poster pairing inspiring upward staircase symbolism with bold bespoke display lettering.',
    overview:
      'Designed the promotional poster for CJC Family’s December 20, 2026 Kampala gathering, "Purpose Beyond Talent" (Ephesians 2:10). Warm amber sunlight frames a silhouetted figure ascending toward light, anchored by structured date, time, and venue cards.',
    objectives: [
      'Evoke aspiration, clarity of calling, and forward momentum visually',
      'Organize date, 3PM–7PM schedule, and Kampala venue cleanly along the bottom grid',
    ],
    toolsAndDisciplines: ['Conference Poster Design', 'Custom Display Typography', 'Atmospheric Colour Grading'],
    outcomes: 'Delivered an international ministry conference poster optimized for social sharing and print.',
    yearNote: '2026 Conference',
  },
  {
    slug: 'rccg-province-115-thank-you-retreat',
    title: 'RCCG Lagos Province 115 — Young Leaders Retreat',
    client: 'RCCG Lagos Province 115 Teens Affairs',
    category: 'Events & Ministry',
    featured: false,
    mainImage: '/assets/aistudio/Thank_you_for_coming_937489b8.jfif',
    gallery: [
      {
        src: '/assets/aistudio/Thank_you_for_coming_937489b8.jfif',
        caption: 'Warm sepia-and-amber post-event appreciation collage from the Provincial Young Leaders Retreat.',
      },
    ],
    summary:
      'Emotionally resonant post-event appreciation poster blending candid worship photography in warm amber light.',
    overview:
      'Created a post-retreat appreciation graphic for RCCG Lagos Province 115 Teens Affairs. Rather than a cold text notice, the design layers candid retreat photography inside warm sepia and radiant light leaks beneath curved display typography.',
    objectives: [
      'Celebrate attendees and capture the genuine atmosphere of the retreat',
      'Maintain crisp institutional branding along the top header margin',
    ],
    toolsAndDisciplines: ['Event Recap Design', 'Double-Exposure & Photo Blending', 'Editorial Typography'],
    outcomes: 'Delivered a memorable keepsake graphic shared across provincial youth communities.',
    yearNote: 'Portfolio Archive',
  },
  {
    slug: 'majesty-birthday-editorial-collage',
    title: 'Majesty — Editorial Birthday Collage',
    client: 'Private Commission',
    category: 'Outdoor & Print',
    featured: false,
    mainImage: '/assets/aistudio/happy_birthday_majesty_b613158b.jfif',
    gallery: [
      {
        src: '/assets/aistudio/happy_birthday_majesty_b613158b.jfif',
        caption: 'Diagonal split-panel portrait collage with subtle prismatic flare and editorial script.',
      },
    ],
    summary:
      'Magazine-grade diagonal split portrait layout balancing four expressive poses with crisp serif and signature script.',
    overview:
      'Crafted an editorial portrait celebration graphic arranged across four clean diagonal panels. Consistent warm skin-tone grading, crisp white dividers, and restrained typography give the tribute a polished fashion-magazine finish.',
    objectives: [
      'Harmonize four distinct studio portraits into one balanced composition',
      'Pair classic editorial serif headline text with an organic handwritten signature accent',
    ],
    toolsAndDisciplines: ['Editorial Portrait Layout', 'Colour Consistency Grading', 'Typography Pairing'],
    outcomes: 'Delivered a high-resolution keepsake graphic ready for print framing and social celebration.',
    yearNote: 'Portfolio Archive',
  },
];
