import { siteContent } from "./site";
import type { IconName, ImageContent, LinkContent, SectionHeadingContent } from "./types";

export type ReadingModeContent = {
  variant: "reader" | "rsvp" | "bionic";
  name: string;
  description: string;
};

export type HomePageContent = {
  hero: { title: string; lede: string; screen: ImageContent };
  experience: {
    title: string;
    modes: readonly ReadingModeContent[];
    sample: string;
    source: string;
    play: string;
    pause: string;
    replay: string;
  };
  gallery: {
    title: string;
    label: string;
    items: readonly { caption: string; description: string; image: ImageContent }[];
  };
  formats: {
    heading: SectionHeadingContent;
    detailsAction: LinkContent;
    items: readonly { name: string; category: string }[];
    note: string;
  };
  privacy: {
    icon: IconName;
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    action: LinkContent;
  };
  openSource: {
    eyebrow: string;
    title: string;
    body: string;
    actions: readonly LinkContent[];
  };
  faq: {
    eyebrow: string;
    title: string;
    contactPrompt: string;
    contactLabel: string;
    contactHref: string;
    items: readonly { question: string; answer: string }[];
  };
  coverage: {
    eyebrow: string;
    title: string;
    body: string;
  };
  finalCta: {
    image: ImageContent;
    eyebrow: string;
    title: string;
    body: string;
  };
};

const reader = {
  src: "/assets/screens/linen-2026.webp",
  alt: "Alice’s Adventures in Wonderland in Kairo’s linen reading theme",
  width: 810,
  height: 1440,
};

export const homeContent = {
  hero: {
    title: "Get lost in a good book.",
    lede: "A free Android reader for your ebooks and documents. Read page by page or one word at a time.",
    screen: { ...reader, src: "/assets/screens/linen-preview.webp", width: 540, height: 960 },
  },
  experience: {
    title: "Three ways to read.",
    modes: [
      {
        variant: "reader",
        name: "Reader",
        description: "Scroll through a chapter at your own pace, with illustrations and bookmarks in place. Switch modes without losing your line.",
      },
      {
        variant: "rsvp",
        name: "Adaptive RSVP",
        description: "Keep your eyes in one place as words pass by. Kairo adjusts the timing for punctuation, syllables and longer words. Try this short example.",
      },
      {
        variant: "bionic",
        name: "Bionic Reading",
        description: "Read several words together, with the start of each word in bold. In Kairo, these groups advance at your chosen pace.",
      },
    ],
    sample: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do.",
    source: "Alice’s Adventures in Wonderland, Lewis Carroll",
    play: "Play sample",
    pause: "Pause",
    replay: "Replay",
  },
  gallery: {
    title: "Inside Kairo",
    label: "Choose an app screen",
    items: [
      {
        caption: "Library",
        description: "Pick up where you left off. Kairo keeps your books, progress and bookmarks together on your device.",
        image: {
          src: "/assets/screens/library-2026.webp",
          alt: "The Kairo library showing a book and its reading progress",
          width: 810,
          height: 1440,
        },
      },
      {
        caption: "Reader",
        description: "Jump to a chapter, scroll through the page or tap a word to start reading from there.",
        image: reader,
      },
      {
        caption: "Word focus",
        description: "Align each word around a highlighted letter. Optional cues show the words just before and after it.",
        image: {
          src: "/assets/screens/rsvp-2026.webp",
          alt: "Kairo’s RSVP screen with the surrounding sentence and playback controls",
          width: 810,
          height: 1440,
        },
      },
      {
        caption: "Pace and focus",
        description: "Start with Balanced, Chill, Narrative, Focus, Flow, Sprint or Study. Fine-tune the timing or let Focus mode pause notifications with your permission.",
        image: {
          src: "/assets/screens/speed-2026.webp",
          alt: "Quick settings for reading speed, text size and Focus mode",
          width: 810,
          height: 1440,
        },
      },
      {
        caption: "Themes and type",
        description: "Choose from six reader themes. Adjust the font, size and brightness to suit the light around you.",
        image: {
          src: "/assets/screens/themes-2026.webp",
          alt: "Reader settings with the Linen theme selected",
          width: 810,
          height: 1440,
        },
      },
      {
        caption: "Bookmarks",
        description: "Save a passage, search inside a book or open the table of contents without leaving the reader.",
        image: {
          src: "/assets/screens/tools-2026.webp",
          alt: "Search, bookmarks and chapter tools over the current page",
          width: 810,
          height: 1440,
        },
      },
      {
        caption: "Import",
        description: "Choose a file from Android storage. Kairo identifies the format and adds the book to your local library.",
        image: {
          src: "/assets/screens/import-2026.webp",
          alt: "Kairo’s file chooser with supported book and document formats",
          width: 810,
          height: 1440,
        },
      },
    ],
  },
  formats: {
    heading: {
      eyebrow: `${siteContent.brand.name} ${siteContent.release.badge} format support`,
      title: "A home for your whole reading list.",
      body:
        "Choose a supported file from Android storage. Kairo detects it automatically, builds a local library entry and opens the same focused reading toolkit.",
    },
    detailsAction: { label: "Format details and limitations", href: "/supported-formats/", icon: "arrow" },
    items: [
      { name: "EPUB", category: "Ebook" },
      { name: "MOBI", category: "Ebook" },
      { name: "PRC", category: "Ebook" },
      { name: "AZW", category: "Ebook" },
      { name: "FB2", category: "Ebook" },
      { name: "PDF", category: "Document" },
      { name: "DOCX", category: "Document" },
      { name: "TXT", category: "Text" },
      { name: "Markdown", category: "Text" },
      { name: "HTML", category: "Text" },
    ],
    note: "DRM-free files only. PDFs require selectable text; image-only and scanned PDFs are not supported yet.",
  },
  privacy: {
    icon: "shield",
    eyebrow: "Local-first by design",
    title: "Your books are not our business.",
    paragraphs: [
      "Kairo has no account system, ads or analytics SDKs. Imported files, extracted content, progress, bookmarks and preferences stay in app-private storage.",
      "Internet access supports Google Play's flexible update flow. It is not used to upload your library or reading activity to a Kairo server.",
    ],
    action: { label: "Read the privacy policy", href: "/privacy-policy/", icon: "arrow" },
  },
  openSource: {
    eyebrow: "Free and open source",
    title: "Built in the open. Shaped by readers.",
    body:
      "Inspect the code, report an issue or help make focused reading better. Kairo is a native Kotlin and Jetpack Compose project on GitHub.",
    actions: [siteContent.actions.repository, siteContent.actions.support],
  },
  faq: {
    eyebrow: "Questions, answered",
    title: "Everything you need before the first page.",
    contactPrompt: "Still wondering about a file or feature? Email",
    contactLabel: siteContent.contactEmail,
    contactHref: `mailto:${siteContent.contactEmail}`,
    items: [
      {
        question: "What is Kairo?",
        answer:
          "Kairo is a free Android reading app for your own DRM-free ebooks and documents. It combines a normal reader with adaptive RSVP and Bionic Reading modes, while keeping books, progress and preferences on your device.",
      },
      {
        question: "Which file formats does Kairo support?",
        answer:
          `${siteContent.brand.name} ${siteContent.release.badge} supports EPUB, MOBI, PRC, AZW, FB2 and FB2.ZIP ebooks; DOCX and text-based PDF documents; and TXT, Markdown, HTML and HTM text files.`,
      },
      {
        question: "What is the difference between RSVP and Bionic Reading?",
        answer:
          "RSVP keeps your eyes at one focal point while words or short phrases change. Bionic Reading shows larger timed chunks and emphasises word beginnings, giving you more surrounding context. Kairo lets you choose either from the same reading position.",
      },
      {
        question: "Does Kairo upload my books or track my reading?",
        answer:
          "No. Imported content, bookmarks, progress and reader preferences stay in app-private storage. Kairo has no accounts, ads or analytics SDKs. Internet access is used for Google Play's in-app update flow, not to send your reading data to a Kairo server.",
      },
      {
        question: "Can Kairo read scanned PDFs or protected ebooks?",
        answer:
          "Not currently. PDFs need selectable text, because Kairo does not perform OCR. Vendor-locked or DRM-protected ebooks are also outside the current parser pipeline.",
      },
      {
        question: "What version of Android is required?",
        answer: `${siteContent.brand.name} supports ${siteContent.release.platform} ${siteContent.release.minimumPlatformVersion} (${siteContent.release.minimumPlatformApi}) and newer and is available free on ${siteContent.actions.getKairo.label}.`,
      },
    ],
  },
  coverage: {
    eyebrow: "Reading guides",
    title: "Go deeper into the way Kairo reads.",
    body: `Clear, focused guides to the formats and reading modes available in ${siteContent.brand.name} ${siteContent.release.badge}.`,
  },
  finalCta: {
    image: {
      ...siteContent.brand.icon,
      width: 88,
      height: 88,
    },
    eyebrow: "Your next chapter, in motion",
    title: "Read differently.",
    body: `${siteContent.brand.name} is free on ${siteContent.release.platform} ${siteContent.release.minimumPlatformVersion} and newer.`,
  },
} satisfies HomePageContent;

export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteContent.origin}/#faq`,
  mainEntity: homeContent.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};
