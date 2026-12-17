export interface LandingGiftTag {
  id: string;
  label: string;
  title: string;
}

export interface HeroFeatureHighlight {
  id: string;
  title: string;
  description: string;
}

export interface PainPointItem {
  id: string;
  orderLabel: string;
  description: string;
}

export interface RootCauseItem {
  id: string;
  badgeLabel: string;
  title: string;
  problem: string;
  solution: string;
}

export interface ConnectedSpeechExample {
  id: string;
  chipLabel: string;
  textbookForm: string;
  nativeSpokenForm: string;
  explanation: string;
}

export interface ReaderFeedbackEntry {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface RoadmapStageItem {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  isHighlighted?: boolean;
}

export interface DailyRoutineSlot {
  id: string;
  periodTitle: string;
  activities: string[];
}

export interface BookChapterItem {
  id: string;
  chapterNumber: string;
  title: string;
  summary: string;
  subItems?: string[];
}

export interface PreviewSectionItem {
  id: string;
  title: string;
  lead: string;
  listIntro?: string;
  bullets: string[];
  closingParagraphs: string[];
  calloutHeading?: string;
  calloutIntro?: string;
  calloutBullets: string[];
  isCollapsible?: boolean;
  expandLabel?: string;
}

export interface BonusGiftItem {
  id: string;
  badgeLabel: string;
  title: string;
  description: string;
}

export interface AudienceGroupItem {
  id: string;
  title: string;
  description: string;
}

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export type CatalogProductFilter = "ALL" | "EBOOK" | "COURSE";

export interface LandingContentConfig {
  checkoutCourseSlug: string;
  catalogDefaultFilter: CatalogProductFilter;
  hero: {
    secondaryCtaText: string;
    secondaryCtaHref: string;
    metaPills: string[];
    bonusTags: LandingGiftTag[];
    featureHighlights: HeroFeatureHighlight[];
  };
  painAndCauses: {
    painEyebrow: string;
    painTitle: string;
    painCalloutLead: string;
    painCalloutQuote: string;
    painCalloutBody: string;
    painPoints: PainPointItem[];
    causesEyebrow: string;
    causesTitle: string;
    causesDescription: string;
    causes: RootCauseItem[];
    quoteText: string;
    quoteSource: string;
  };
  connectedSpeech: {
    eyebrow: string;
    title: string;
    description: string;
    textbookLabel: string;
    nativeSpokenLabel: string;
    examples: ConnectedSpeechExample[];
  };
  authorAndFeedback: {
    authorEyebrow: string;
    authorTitle: string;
    authorParagraphs: string[];
    authorQuoteText: string;
    authorQuoteSource: string;
    scienceTitle: string;
    scienceDescription: string;
    feedbackEyebrow: string;
    feedbackTitle: string;
    feedbackDescription: string;
    feedbackItems: ReaderFeedbackEntry[];
  };
  roadmapAndAudience: {
    roadmapEyebrow: string;
    roadmapTitle: string;
    roadmapDescription: string;
    roadmapStages: RoadmapStageItem[];
    curveBadgeLabel: string;
    curveHeading: string;
    curveDescription: string;
    curveTakeaway: string;
    routineEyebrow: string;
    routineTitle: string;
    routineDescription: string;
    routineSlots: DailyRoutineSlot[];
    fiveMinutesLead: string;
    fiveMinutesBody: string;
    audienceEyebrow: string;
    audienceTitle: string;
    audienceGroups: AudienceGroupItem[];
    notSuitableTitle: string;
    notSuitableReasons: string[];
  };
  bookContentAndGifts: {
    chaptersEyebrow: string;
    chaptersTitle: string;
    chaptersDescription: string;
    chapters: BookChapterItem[];
    previewEyebrow: string;
    previewTitle: string;
    previewDescription: string;
    previewChapterLabel: string;
    previewChapterTitle: string;
    previewIntroParagraphs: string[];
    previewHighlightsTitle: string;
    previewHighlightsList: string[];
    previewSection11Title: string;
    previewSection11Lead: string;
    previewSection11ListIntro: string;
    previewSection11Bullets: string[];
    previewSection11ClosingParagraphs: string[];
    previewGoalHeading: string;
    previewGoalIntro: string;
    previewGoalBullets: string[];
    previewExpandLabel: string;
    previewSection12Title: string;
    previewSection12Body: string;
    previewSections?: PreviewSectionItem[];
    previewFooterPrompt: string;
    previewFooterCtaText: string;
    previewFooterCtaHref: string;
    giftsEyebrow: string;
    giftsTitle: string;
    giftsDescription: string;
    gifts: BonusGiftItem[];
    bundleEyebrow: string;
    bundleIncludedItems: string[];
    bundleDisplayPrice: string;
    bundleDailyBreakdownNote: string;
    bundleCtaText: string;
    bundleCtaHref: string;
  };
  communityAndFinalCta: {
    communityPerks: string[];
    finalCtaTitle: string;
    finalCtaDescription: string;
    finalCtaQuoteText: string;
    finalCtaAuthorName: string;
  };
}
