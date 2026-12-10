export type HeroSlideContent = {
  customContent?: boolean;
  showEligibilityForm?: boolean;
  showHeroButtons?: boolean;
  mainHeading?: string;
  mainHeadingColor?: string;
  rotatingWords?: string;
  rotatingWordsColor?: string;
  subHeading?: string;
  subHeadingColor?: string;
  paragraph?: string;
  paragraphColor?: string;
};

export const HERO_SLIDE_CONTENT_FIELDS = [
  'mainHeading',
  'mainHeadingColor',
  'rotatingWords',
  'rotatingWordsColor',
  'subHeading',
  'subHeadingColor',
  'paragraph',
  'paragraphColor',
] as const satisfies readonly (keyof HeroSlideContent)[];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseHeroSlideContent(value: unknown): HeroSlideContent {
  const content: HeroSlideContent = {};
  if (!isRecord(value)) return content;

  if (typeof value.customContent === 'boolean') content.customContent = value.customContent;
  if (typeof value.showEligibilityForm === 'boolean') {
    content.showEligibilityForm = value.showEligibilityForm;
  }
  if (typeof value.showHeroButtons === 'boolean') content.showHeroButtons = value.showHeroButtons;

  for (const field of HERO_SLIDE_CONTENT_FIELDS) {
    if (typeof value[field] === 'string') content[field] = value[field];
  }

  return content;
}

export function parseHeroSlideContentMap(value: unknown): Record<string, HeroSlideContent> {
  if (!isRecord(value)) return {};

  return Object.fromEntries(
    Object.entries(value).map(([id, content]) => [id, parseHeroSlideContent(content)]),
  );
}
