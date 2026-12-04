import { siteContent } from "./site";
import type { ImageContent } from "./types";

export const siteOrigin = siteContent.origin;

export type SeoPage = {
  path: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  heading: string;
  summary: string;
  keywords: readonly string[];
  sections: readonly {
    title: string;
    body: string;
    image?: ImageContent;
  }[];
  installAfterSections?: boolean;
  highlights: readonly string[];
  related: readonly string[];
};

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  keywords: string | readonly string[];
};

export const homeSeo: SeoRoute = {
  path: "/",
  title: "Kairo: Free Open-Source RSVP Reader for Android",
  description:
    "Kairo is a free, open-source Android RSVP reader. Open EPUB, PDF and DOCX files, switch between reading modes and keep your library on your device.",
  keywords: [
    "Kairo reader",
    "Android RSVP reader",
    "Bionic Reading app",
    "speed reading app",
    "EPUB reader",
    "PDF reader",
    "DOCX reader",
    "local ebook reader",
  ],
};

export const privacyPolicySeo: SeoRoute = {
  path: "/privacy-policy/",
  title: "Privacy Policy for the Kairo Android Reading App",
  description:
    "How Kairo handles imported books, reading progress, preferences, Android backup, Play updates and support messages while keeping reading data local.",
  keywords: ["Kairo privacy policy", "Android reader privacy", "local reading data", "Kairo app data"],
};

export const seoPages: readonly SeoPage[] = [
  {
    path: "/rsvp-reading-app/",
    navLabel: "How RSVP works",
    eyebrow: "Reading guide",
    title: "What Is RSVP Reading? How Word-by-Word Reading Works | Kairo",
    description:
      "Learn what Rapid Serial Visual Presentation means, how words per minute and punctuation pauses work, and when to switch back to the full page.",
    heading: "What is RSVP reading?",
    summary:
      "RSVP stands for Rapid Serial Visual Presentation. Instead of scanning across a page, you read words or short phrases as they appear one after another in a fixed area. You choose the pace.",
    keywords: ["what is RSVP reading", "rapid serial visual presentation", "word-by-word reading", "RSVP reading guide"],
    sections: [
      {
        title: "What the WPM setting actually does",
        body:
          "Words per minute sets the base pace. At a fixed 300 WPM, a single word would stay on screen for about a fifth of a second. Adaptive RSVP can hold some words or punctuation longer, so the actual pace can vary with the text.",
      },
      {
        title: "Why a word might be highlighted",
        body:
          "Some RSVP readers mark and align a letter inside each word. In Kairo this is optional and is called ORP highlighting. It gives you a visible point to look at while the rest of the word changes.",
      },
      {
        title: "Try it, then switch back when you need context",
        body:
          "Pick a familiar paragraph and start at a comfortable pace. Pause or replay a phrase if it goes by too quickly. For a diagram, dialogue you want to reread, or an argument you need to compare across paragraphs, return to the full page.",
      },
    ],
    highlights: ["One word or short phrase at a time", "Adjustable base pace", "Optional focus point", "Pause, replay or return to the page"],
    related: ["/android-rsvp-reader/", "/epub-speed-reading-app/", "/orp-highlighting/"],
  },
  {
    path: "/android-rsvp-reader/",
    navLabel: "Android RSVP reader",
    eyebrow: "Free and open source",
    title: "Android RSVP Reader for EPUB, PDF and DOCX | Kairo",
    description:
      "Get Kairo, a free, open-source RSVP reader for Android. Import DRM-free EPUB, PDF and DOCX files and switch between timed and full-page reading.",
    heading: "A free, open-source RSVP reader for Android",
    summary:
      `Bring your own books and documents. Read the full page or switch to word-by-word RSVP without copying and pasting your text. Kairo runs on ${siteContent.release.platform} ${siteContent.release.minimumPlatformVersion} and newer, with no account or ads.`,
    keywords: ["Android RSVP reader", "open-source RSVP app", "Android ebook reader", "offline reading app"],
    sections: [
      {
        title: "Read your own files",
        body:
          "Import DRM-free EPUB and other ebooks, PDF documents with selectable text, Word files and more. Kairo keeps your books and reading positions in its local library so you can keep reading offline after import.",
      },
      {
        title: "Switch between the page and RSVP",
        body:
          "Use the standard reader for chapter context, images and bookmarks. Open RSVP from your current position when you want text presented word by word, then return to the page without leaving the book.",
      },
      {
        title: "Set the pace and the look",
        body:
          "Adjust words per minute, punctuation pauses, font size and themes to suit the material. Start with a built-in profile and fine-tune it, or leave RSVP off and read normally.",
      },
    ],
    highlights: [siteContent.release.platformRequirement, "No account or ads", "Local books and progress", "Standard reader, RSVP and Bionic Reading"],
    related: ["/epub-speed-reading-app/", "/rsvp-reading-app/", "/supported-formats/"],
  },
  {
    path: "/epub-speed-reading-app/",
    navLabel: "EPUB speed reading",
    eyebrow: "Step-by-step guide",
    title: "How to Speed Read DRM-Free EPUB Books on Android | Kairo",
    description:
      "Open a DRM-free EPUB in Kairo for Android, start word-by-word RSVP from your current position, and switch back to the full chapter when you need it.",
    heading: "How to read a DRM-free EPUB with RSVP on Android",
    summary:
      "You can start with an EPUB you already have. Kairo keeps the chapter and any inline images available in the standard reader while you switch into and out of word-by-word playback.",
    keywords: ["EPUB speed reading app", "EPUB RSVP reader", "Android EPUB reader", "DRM-free EPUB Android"],
    sections: [
      {
        title: "Import the EPUB from your device",
        body:
          "Save a DRM-free .epub file to your device. In Kairo’s library, open the book import option, tap Choose file, and select the EPUB in Android’s file picker. Once it appears in the library, open the book. Store-locked EPUBs are not supported.",
        image: {
          src: "/assets/screens/import-2026.webp",
          alt: "Kairo’s import screen on Android",
          width: 810,
          height: 1440,
        },
      },
      {
        title: "Start RSVP at your focus word",
        body:
          "In the standard reader, move to the part of the chapter you want to read. Tap the highlighted focus word or use the reader’s play control to start RSVP from that position. Choose a comfortable pace, then adjust it from the playback controls.",
        image: {
          src: "/assets/screens/reader-rsvp-dock.webp",
          alt: "Kairo’s standard reader with the focus word and RSVP play control",
          width: 1080,
          height: 1920,
        },
      },
      {
        title: "Switch back to the full chapter",
        body:
          "Press and hold the RSVP screen to exit back to the standard reader. You can see the surrounding paragraphs and any inline illustrations again, without reimporting the book or finding the chapter from scratch.",
        image: {
          src: "/assets/screens/rsvp-2026.webp",
          alt: "Kairo’s RSVP player with word-by-word text and playback controls",
          width: 810,
          height: 1440,
        },
      },
    ],
    installAfterSections: true,
    highlights: ["DRM-free EPUB files", "Start from the current focus word", "Switch back to the full page", "Local bookmarks and progress"],
    related: ["/android-rsvp-reader/", "/rsvp-reading-app/", "/supported-formats/"],
  },
  {
    path: "/orp-highlighting/",
    navLabel: "ORP highlighting",
    eyebrow: "Visual anchor",
    title: "ORP Highlighting for Clearer RSVP Speed Reading | Kairo",
    description:
      "Learn how Kairo uses optimal recognition point highlighting, stable alignment and optional context cues to make RSVP reading easier to track.",
    heading: "Keep the word moving. Keep your eyes steady.",
    summary:
      "The optimal recognition point is the part of a word your eyes tend to recognise most efficiently. Kairo can align and highlight that pivot so each new word lands in a more consistent place.",
    keywords: ["ORP highlighting", "optimal recognition point", "RSVP focus point", "speed reading pivot letter"],
    sections: [
      {
        title: "Why words shift during basic RSVP",
        body:
          "Centred words have different lengths, so their useful recognition point moves from frame to frame. ORP alignment offsets each word around a stable pivot instead of centring every word by its outer edges.",
      },
      {
        title: "Guidance you can control",
        body:
          "Kairo can colour the pivot letter and show subtle horizontal guides around the focus band. Both are optional, so the screen can be as instructive or as quiet as you prefer.",
      },
      {
        title: "A visual system paired with natural timing",
        body:
          "Stable alignment helps recognition, while adaptive holds make room for punctuation and complexity. Kairo combines both rather than asking a single visual trick to carry the whole reading experience.",
      },
    ],
    highlights: ["Pivot-letter highlight", "Stable word alignment", "Optional guide lines", "Peripheral context assist"],
    related: ["/rsvp-reading-app/", "/calm-speed-reading-app/", "/android-rsvp-reader/"],
  },
  {
    path: "/calm-speed-reading-app/",
    navLabel: "Calm speed reading",
    eyebrow: "Speed without chaos",
    title: "A Calm Speed Reading App for Focused Android Reading | Kairo",
    description:
      "Kairo combines RSVP, Bionic Reading, low-glare themes, focus controls and natural pacing for readers who want speed without visual pressure.",
    heading: "Reading faster should still feel like reading.",
    summary:
      "Kairo is designed around intentional momentum: enough control to suit the material, enough quiet to stay immersed and no performance theatre competing with the words.",
    keywords: ["calm speed reading app", "focus reading app", "low distraction reader", "Android speed reading"],
    sections: [
      {
        title: "Choose a mode that fits the moment",
        body:
          "Use the standard reader when context matters, RSVP when you want one stable focal point, or Bionic Reading when you want larger text chunks with emphasised word beginnings.",
      },
      {
        title: "Profiles before complexity",
        body:
          "Balanced, Chill, Narrative, Focus, Flow, Sprint and Study profiles give you useful pacing shapes immediately. Detailed timing and readability controls remain available when you want them.",
      },
      {
        title: "Make the screen quieter",
        body:
          "Low-glare themes, independent text brightness, minimal chrome and optional Do Not Disturb integration reduce the things competing with a focused session.",
      },
    ],
    highlights: ["Three reading experiences", "Seven RSVP profiles", "Six reader themes", "Optional focus mode"],
    related: ["/bionic-reading-app/", "/rsvp-reading-app/", "/orp-highlighting/"],
  },
  {
    path: "/mobi-epub-reader-android/",
    navLabel: "MOBI and EPUB",
    eyebrow: "Ebook library",
    title: "MOBI and EPUB Reader for Android with RSVP | Kairo",
    description:
      "Read DRM-free MOBI, PRC, AZW, EPUB and FB2 ebooks in Kairo, with local progress, bookmarks, a clean reader, RSVP and Bionic Reading.",
    heading: "Your DRM-free ebooks, in one focused Android library.",
    summary:
      "Kairo supports the ebook formats readers already own and keeps the path from file picker to focused reading short. Vendor-locked books remain outside the current parser pipeline.",
    keywords: ["MOBI EPUB reader Android", "MOBI reader", "EPUB reader", "PRC reader", "AZW reader", "FB2 reader"],
    sections: [
      {
        title: "Ebook formats beyond EPUB",
        body:
          "Kairo reads DRM-free EPUB, MOBI, PRC, AZW, FB2 and FB2.ZIP files. It automatically detects the selected format instead of asking you to choose a parser first.",
      },
      {
        title: "A library that remembers",
        body:
          "Available covers and metadata appear alongside completion progress and estimated time remaining. A dedicated bookmarks tab gives saved positions a home outside the reader.",
      },
      {
        title: "Normal reading and focused reading",
        body:
          "Use chapter navigation and the table of contents when you need the whole page, then launch RSVP or Bionic Reading from the current position when you want stronger momentum.",
      },
    ],
    highlights: ["EPUB, MOBI, PRC and AZW", "FB2 and FB2.ZIP", "Automatic format detection", "Cover, progress and bookmark library"],
    related: ["/supported-formats/", "/epub-speed-reading-app/", "/android-rsvp-reader/"],
  },
  {
    path: "/supported-formats/",
    navLabel: "Supported formats",
    eyebrow: "Bring your own files",
    title: "Kairo Supported Ebook and Document Formats for Android",
    description:
      `See every format ${siteContent.brand.name} ${siteContent.release.badge} supports: EPUB, MOBI, PRC, AZW, FB2, PDF, DOCX, TXT, Markdown and HTML, plus current limitations.`,
    heading: "Books, documents and text. One reading workflow.",
    summary:
      `${siteContent.brand.name} ${siteContent.release.badge} automatically detects ten format families selected through Android's document picker. Files are parsed locally and added to the same library.`,
    keywords: ["Kairo supported formats", "EPUB MOBI PDF DOCX reader", "FB2 Android reader", "Markdown reader Android"],
    sections: [
      {
        title: "Ebooks",
        body:
          "Supported ebook formats are DRM-free EPUB, MOBI, PRC, AZW, FB2 and FB2.ZIP. Vendor protection and locked ebooks are not supported.",
      },
      {
        title: "Documents",
        body:
          "Kairo imports DOCX files and PDFs that contain selectable text. Scanned or image-only PDFs need OCR, which is not part of the current app.",
      },
      {
        title: "Text and web formats",
        body:
          "Plain TXT, Markdown (.md and .markdown), HTML and HTM files can join the library too. Kairo turns their text into the same reader, RSVP and Bionic Reading flow.",
      },
    ],
    highlights: ["Ten format families", "Automatic detection", "Local parsing", "Clear DRM and PDF limitations"],
    related: ["/mobi-epub-reader-android/", "/epub-speed-reading-app/", "/android-rsvp-reader/"],
  },
  {
    path: "/bionic-reading-app/",
    navLabel: "Bionic Reading",
    eyebrow: "Chunked focus",
    title: "Bionic Reading App for Android Books and Documents | Kairo",
    description:
      "Use Kairo's Bionic Reading mode with EPUB, PDF, DOCX and more. Emphasised word beginnings, timed chunks and focus controls keep text moving.",
    heading: "Bionic Reading, connected to the rest of your book.",
    summary:
      "Kairo's Bionic Reading mode presents timed chunks with emphasised word beginnings, giving you more surrounding context than single-word RSVP while preserving forward motion.",
    keywords: ["Bionic Reading app", "Bionic Reading Android", "bold first letters reader", "timed chunk reading"],
    sections: [
      {
        title: "Context in larger pieces",
        body:
          "Instead of replacing the whole view with one word, Bionic Reading advances through readable chunks. Word beginnings are emphasised to create visual landmarks across each block.",
      },
      {
        title: "A mode, not a separate import workflow",
        body:
          "Choose Bionic Reading from the same launcher as RSVP and begin at the current focus word. It works with the books and documents already in your Kairo library.",
      },
      {
        title: "Tune emphasis and presentation",
        body:
          "Fixation strength, highlight strength, font size and text brightness can be adjusted from dedicated settings or the quick controls available during a session.",
      },
    ],
    highlights: ["Timed text chunks", "Emphasised word beginnings", "Adjustable fixation strength", "Shared book progress"],
    related: ["/calm-speed-reading-app/", "/rsvp-reading-app/", "/supported-formats/"],
  },
];

export const allSeoRoutes: readonly SeoRoute[] = [homeSeo, ...seoPages, privacyPolicySeo];

export function normalizePath(path: string) {
  const cleanPath = (path.split(/[?#]/)[0] || "/").trim();
  const withLeadingSlash = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;

  if (withLeadingSlash === "/") return "/";
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function seoPageForPath(path: string) {
  const normalized = normalizePath(path);
  return seoPages.find((page) => page.path === normalized);
}

export function privacyPolicyForPath(path: string) {
  return normalizePath(path) === privacyPolicySeo.path ? privacyPolicySeo : undefined;
}

export function seoForPath(path: string) {
  return privacyPolicyForPath(path) ?? seoPageForPath(path) ?? homeSeo;
}

export function canonicalUrlForPath(path: string) {
  return `${siteOrigin}${normalizePath(path)}`;
}
