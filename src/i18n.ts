export const languages = ['pl', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'pl';

/** Each page has its own URL per language (Polish at the root, English under /en/). */
export const routes = {
  home: { pl: '/', en: '/en/' },
  about: { pl: '/o-klubie/', en: '/en/about/' },
  schedule: { pl: '/treningi/', en: '/en/schedule/' },
  membership: { pl: '/czlonkostwo/', en: '/en/membership/' },
  news: { pl: '/aktualnosci/', en: '/en/news/' },
  gallery: { pl: '/galeria/', en: '/en/gallery/' },
  contact: { pl: '/kontakt/', en: '/en/contact/' },
} as const;
export type RouteKey = keyof typeof routes;

export type Alternates = Record<Lang, string>;

export function postUrl(slug: string, lang: Lang) {
  return `${routes.news[lang]}${slug}/`;
}

export const htmlLang: Record<Lang, string> = { pl: 'pl-PL', en: 'en-GB' };

export const ui = {
  pl: {
    'nav.home': 'Start',
    'nav.about': 'O klubie',
    'nav.schedule': 'Treningi',
    'nav.membership': 'Członkostwo',
    'nav.news': 'Aktualności',
    'nav.gallery': 'Galeria',
    'nav.contact': 'Kontakt',
    'nav.menu': 'Menu',
    'lang.switch': 'English',
    'lang.switchLabel': 'Switch to English',
    'skip': 'Przejdź do treści',

    'home.eyebrow': 'Curling w Gdańsku',
    'home.tagline': 'Curling w Trójmieście – trenuj z nami, rywalizuj, poznaj świetnych ludzi.',
    'home.ctaTry': 'Spróbuj curlingu',
    'home.ctaSchedule': 'Zobacz treningi',
    'home.highlight1': 'Sprzęt zapewnia klub',
    'home.highlight2': 'Grupy dla początkujących',
    'home.highlight3': 'Treningi w Gdańsku',
    'home.whenTitle': 'Kiedy gramy',
    'home.whereTitle': 'Gdzie gramy',
    'home.upcomingTitle': 'Nadchodzące zawody',
    'home.latestTitle': 'Najnowsze wpisy',
    'home.allNews': 'Wszystkie aktualności',
    'home.noUpcoming': 'Brak zaplanowanych zawodów – zajrzyj wkrótce.',

    'faq.title': 'Najczęstsze pytania',
    'faq.q1': 'Czy potrzebuję własnego sprzętu na pierwszy trening?',
    'faq.a1': 'Nie – szczotki, nakładki poślizgowe (slidery) oraz kamienie zapewnia klub na miejscu.',
    'faq.q2': 'Jak się ubrać na lód?',
    'faq.a2': 'Wystarczą czyste buty sportowe na płaskiej podeszwie, ciepłe i wygodne ubranie niekrępujące ruchów oraz lekkie rękawiczki.',
    'faq.q3': 'Czy muszę mieć wcześniejsze doświadczenie?',
    'faq.a3': 'Nie, prowadzimy zajęcia wprowadzające dla osób początkujących – podstawy poznasz już podczas pierwszego wejścia na lód.',

    'schedule.weekly': 'Tygodniowy plan',
    'schedule.day': 'Dzień',
    'schedule.time': 'Godziny',
    'schedule.what': 'Zajęcia',
    'schedule.beginners': 'dla początkujących',
    'schedule.competitions': 'Zawody',

    'day.mon': 'Poniedziałek', 'day.tue': 'Wtorek', 'day.wed': 'Środa', 'day.thu': 'Czwartek',
    'day.fri': 'Piątek', 'day.sat': 'Sobota', 'day.sun': 'Niedziela',

    'news.title': 'Aktualności',
    'news.description': 'Co słychać w klubie: wydarzenia, zawody i wyniki naszych drużyn.',
    'news.all': 'Wszystkie',
    'news.readMore': 'Czytaj dalej',
    'news.back': 'Wróć do aktualności',
    'news.empty': 'Brak wpisów.',
    'news.photos': 'Zdjęcia',
    'news.videos': 'Filmy',
    'news.when': 'Kiedy',
    'news.where': 'Gdzie',
    'cat.news': 'Klub',
    'cat.competition': 'Zawody',
    'cat.results': 'Wyniki',

    'translation.machine': 'Ten tekst został przetłumaczony automatycznie.',
    'translation.missing': 'Ten tekst nie jest jeszcze dostępny po polsku.',

    'gallery.title': 'Galeria',
    'gallery.description': 'Zdjęcia i filmy z treningów, zawodów i życia klubu.',
    'gallery.albums': 'Albumy',
    'gallery.fromNews': 'Zdjęcia z aktualności',
    'gallery.videos': 'Filmy',
    'gallery.photos': 'zdjęć',
    'gallery.close': 'Zamknij',
    'gallery.prev': 'Poprzednie',
    'gallery.next': 'Następne',

    'contact.title': 'Kontakt',
    'contact.description': 'Jak się z nami skontaktować i jak do nas trafić.',
    'contact.write': 'Napisz do nas',
    'contact.call': 'Zadzwoń',
    'contact.follow': 'Obserwuj nas',
    'contact.address': 'Adres',
    'contact.directions': 'Dojazd',
    'contact.openMap': 'Otwórz w Google Maps',

    'footer.rights': 'Wszystkie prawa zastrzeżone.',
    'footer.privacy': 'Publikujemy wizerunek osób zgodnie z RODO. Jeśli chcesz usunąć zdjęcie ze swoim udziałem, napisz do nas.',

    '404.title': 'Nie znaleziono strony',
    '404.text': 'Ta strona nie istnieje lub została przeniesiona.',
    '404.home': 'Wróć na stronę główną',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.schedule': 'Schedule',
    'nav.membership': 'Membership',
    'nav.news': 'News',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'lang.switch': 'Polski',
    'lang.switchLabel': 'Przełącz na polski',
    'skip': 'Skip to content',

    'home.eyebrow': 'Curling in Gdańsk',
    'home.tagline': 'Curling in the Tricity – train with us, compete, and meet great people.',
    'home.ctaTry': 'Try curling',
    'home.ctaSchedule': 'See the schedule',
    'home.highlight1': 'Equipment provided by the club',
    'home.highlight2': 'Beginner-friendly sessions',
    'home.highlight3': 'Regular ice time in Gdańsk',
    'home.whenTitle': 'When we play',
    'home.whereTitle': 'Where we play',
    'home.upcomingTitle': 'Upcoming competitions',
    'home.latestTitle': 'Latest posts',
    'home.allNews': 'All news',
    'home.noUpcoming': 'No competitions scheduled – check back soon.',

    'faq.title': 'Frequently asked questions',
    'faq.q1': 'Do I need my own equipment for the first session?',
    'faq.a1': 'No – the club provides brooms, sliders, and stones on site.',
    'faq.q2': 'What should I wear on the ice?',
    'faq.a2': 'Bring clean flat-soled athletic shoes, warm flexible layers that do not restrict movement, and light gloves.',
    'faq.q3': 'Do I need prior experience?',
    'faq.a3': 'Not at all. We run beginner-friendly sessions where you will learn the basics during your very first time on the ice.',

    'schedule.weekly': 'Weekly schedule',
    'schedule.day': 'Day',
    'schedule.time': 'Time',
    'schedule.what': 'Session',
    'schedule.beginners': 'for beginners',
    'schedule.competitions': 'Competitions',

    'day.mon': 'Monday', 'day.tue': 'Tuesday', 'day.wed': 'Wednesday', 'day.thu': 'Thursday',
    'day.fri': 'Friday', 'day.sat': 'Saturday', 'day.sun': 'Sunday',

    'news.title': 'News',
    'news.description': 'What is happening in the club: events, competitions and how our teams are doing.',
    'news.all': 'All',
    'news.readMore': 'Read more',
    'news.back': 'Back to news',
    'news.empty': 'No posts yet.',
    'news.photos': 'Photos',
    'news.videos': 'Videos',
    'news.when': 'When',
    'news.where': 'Where',
    'cat.news': 'Club',
    'cat.competition': 'Competition',
    'cat.results': 'Results',

    'translation.machine': 'This text was translated automatically from Polish.',
    'translation.missing': 'This post is not translated yet – showing the Polish original.',

    'gallery.title': 'Gallery',
    'gallery.description': 'Photos and videos from training sessions, competitions and club life.',
    'gallery.albums': 'Albums',
    'gallery.fromNews': 'Photos from the news',
    'gallery.videos': 'Videos',
    'gallery.photos': 'photos',
    'gallery.close': 'Close',
    'gallery.prev': 'Previous',
    'gallery.next': 'Next',

    'contact.title': 'Contact',
    'contact.description': 'How to reach us and how to find the rink.',
    'contact.write': 'Email us',
    'contact.call': 'Call us',
    'contact.follow': 'Follow us',
    'contact.address': 'Address',
    'contact.directions': 'Getting here',
    'contact.openMap': 'Open in Google Maps',

    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'We publish photos of people in line with GDPR. If you want a photo of yourself removed, let us know.',

    '404.title': 'Page not found',
    '404.text': 'This page does not exist or has been moved.',
    '404.home': 'Back to the home page',
  },
} as const;

export type UiKey = keyof (typeof ui)['pl'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export function formatDate(date: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) {
  return new Intl.DateTimeFormat(htmlLang[lang], { timeZone: 'Europe/Warsaw', ...opts }).format(date);
}

/** Alternates for a static page, used by the language switcher and hreflang tags. */
export function alternatesFor(key: RouteKey): Alternates {
  return { ...routes[key] };
}
