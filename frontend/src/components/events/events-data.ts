import type { EventGridEntry } from './EventsGrid';

export interface EventDetailSection {
  heading: string;
  items?: string[];
  body?: string;
}

export interface EventDetailData {
  slug: string;
  title: string;
  category: 'Past Events' | 'Upcoming Events';
  date: string;
  time: string;
  mode: string;
  language: string;
  imageUrl: string;
  shortDescription: string;
  paragraphs: string[];
  highlights: string[];
  sections?: EventDetailSection[];
  closingNote?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const EVENT_DETAILS: EventDetailData[] = [
  {
    slug: 'free-linkedin-webinar-business-digitalization',
    title: 'तुमचा व्यवसाय डिजिटल आहे का? | Free LinkedIn Webinar',
    category: 'Past Events',
    date: '16/06/2026',
    time: '5:00 PM',
    mode: 'LinkedIn Live (Online)',
    language: 'Marathi / English',
    imageUrl: '/images/contact-hero-building.jpg',
    shortDescription:
      'महाराष्ट्रातील व्यवसाय झपाट्याने डिजिटल होत आहेत. तुमचा व्यवसाय अजूनही ऑफलाइन आहे का? या मोफत LinkedIn Webinar मध्ये सहभागी व्हा आणि व्यवसाय ऑनलाइन कसा वाढवायचा हे जाणून घ्या.',
    paragraphs: [
      'आजच्या स्पर्धात्मक व्यावसायिक वातावरणात डिजिटल उपस्थिती ही प्रत्येक व्यवसायाची गरज बनली आहे. ग्राहकांची माहिती शोधण्याची, उत्पादने व सेवा निवडण्याची आणि व्यवसायांशी संपर्क साधण्याची पद्धत मोठ्या प्रमाणात ऑनलाइन झाली आहे. त्यामुळे व्यवसायाच्या वाढीसाठी डिजिटल माध्यमांचा प्रभावी वापर करणे अत्यंत महत्त्वाचे ठरते.',
      'Walstar Technologies आयोजित या मोफत LinkedIn Webinar मध्ये व्यवसाय डिजिटल करण्यासाठी आवश्यक असलेल्या मूलभूत संकल्पना, LinkedIn चा प्रभावी वापर, ऑनलाइन ब्रँडिंग, ग्राहक मिळविण्याच्या आधुनिक पद्धती आणि डिजिटल वाढीसाठी उपयुक्त रणनीती याविषयी सविस्तर माहिती दिली जाईल.',
    ],
    highlights: [],
    sections: [
      {
        heading: 'Webinar मध्ये आपण काय शिकाल?',
        items: [
          'व्यवसायासाठी डिजिटल उपस्थितीचे महत्त्व',
          'LinkedIn चा व्यवसायासाठी प्रभावी वापर',
          'व्यावसायिक प्रोफाइल आणि कंपनी पेज तयार करण्याच्या पद्धती',
          'ऑनलाइन ब्रँड निर्माण करण्यासाठी आवश्यक बाबी',
          'नवीन ग्राहक आणि व्यावसायिक संधी मिळविण्याच्या रणनीती',
        ],
      },
      {
        heading: 'हा Webinar कोणासाठी आहे?',
        items: [
          'लघु व मध्यम उद्योग मालक',
          'उद्योजक आणि व्यावसायिक',
          'स्टार्टअप संस्थापक',
          'व्यापारी आणि सेवा पुरवठादार',
          'फ्रीलान्सर्स',
        ],
      },
      {
        heading: 'Webinar ची प्रमुख वैशिष्ट्ये',
        items: [
          'सहभाग पूर्णपणे मोफत',
          'LinkedIn Live द्वारे थेट प्रसारण',
          'अनुभवी तज्ज्ञांचे मार्गदर्शन',
          'प्रत्यक्ष उदाहरणांवर आधारित माहिती',
          'प्रश्नोत्तर सत्र',
        ],
      },
      {
        heading: 'का सहभागी व्हावे?',
        body: 'डिजिटल माध्यमांचा योग्य वापर केल्यास व्यवसायाची दृश्यमानता वाढते, नवीन ग्राहक मिळविणे सोपे होते आणि व्यवसायाच्या वाढीसाठी नवीन संधी उपलब्ध होतात. या Webinar मधून तुम्हाला तुमचा व्यवसाय अधिक प्रभावीपणे ऑनलाइन कसा आणायचा आणि डिजिटल प्लॅटफॉर्म्सचा योग्य उपयोग कसा करायचा याविषयी मार्गदर्शन मिळेल.',
      },
    ],
    closingNote:
      'आजच नोंदणी करा आणि तुमच्या व्यवसायाच्या डिजिटल प्रवासाची पुढील पायरी निश्चित करा',
    ctaLabel: 'Register / Contact Us',
    ctaHref: '/contact',
  },
];

export function getEventBySlug(slug: string): EventDetailData | undefined {
  return EVENT_DETAILS.find((e) => e.slug === slug);
}

export function toEventGridEntries(): EventGridEntry[] {
  return EVENT_DETAILS.map((e) => ({
    slug: e.slug,
    href: `/event/${e.slug}`,
    title: e.title,
    category: e.category,
    description: e.shortDescription,
    date: e.date,
    time: e.time,
    imageUrl: e.imageUrl,
  }));
}
