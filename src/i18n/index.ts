// The site's languages and every string on the site. (The games' titles are the same in every
// language; they are in src/data/games.ts.)
// Adding a language: add it to `locales` here and to `i18n.locales` in astro.config.mjs, give it a
// dictionary below and a folder in src/pages.

export const locales = ["en", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A language's own name, as the language switch shows it. */
export const localeNames: Record<Locale, string> = { en: "English", ko: "한국어" };
/** The short form on the switch. */
export const localeShort: Record<Locale, string> = { en: "EN", ko: "KO" };
/** Open Graph's name for the language. */
export const ogLocales: Record<Locale, string> = { en: "en_US", ko: "ko_KR" };

export function toLocale(value: string | undefined): Locale {
  return (locales as readonly string[]).includes(value ?? "") ? (value as Locale) : defaultLocale;
}

export const site = {
  name: "Blue Meteor Studio",
  url: "https://blue-meteor-studio.github.io",
  github: "https://github.com/blue-meteor-studio",
} as const;

const en = {
  meta: {
    title: "Blue Meteor Studio",
    titleSuffix: "Game studio",
    description: "Blue Meteor Studio is a game studio, now developing Last Marble Crusher and Ninefall Survivors.",
  },
  a11y: {
    skip: "Skip to content",
    home: "Blue Meteor Studio, to the top of the page",
    mainNav: "Sections",
    language: "Language",
    newTab: "opens in a new tab",
  },
  nav: {
    about: "About",
    games: "Games",
  },
  hero: {
    lead: "A moment of light. A long afterglow.",
    cta: "See the games",
    nowLabel: "In development",
  },
  about: {
    heading: "About",
    /** Set large, one line each. */
    statement: ["Simple rules.", "Weight behind every move."],
    /** One sentence in parts: where it has to break, it breaks between them first. */
    detail: [
      "Blue Meteor Studio starts from rules anyone can learn in a minute,",
      "and builds them into games that are hard to put down.",
    ],
  },
  games: {
    heading: "Games",
    status: "In development",
    soon: "Details to be announced.",
    // The slide show, for screen readers.
    carousel: "slide show",
    slide: "slide",
    choose: "Choose a game",
    stop: "Stop the slide show",
    start: "Start the slide show",
  },
  footer: {
    tagline: "Game studio",
    site: "Site",
    games: "Games",
    elsewhere: "Elsewhere",
    rights: "All rights reserved.",
  },
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Dictionary = Widen<typeof en>;

const ko: Dictionary = {
  meta: {
    title: "Blue Meteor Studio",
    titleSuffix: "게임 개발사",
    description:
      "Blue Meteor Studio는 게임 개발사입니다. 지금 Last Marble Crusher와 Ninefall Survivors를 개발하고 있습니다.",
  },
  a11y: {
    skip: "본문으로 건너뛰기",
    home: "Blue Meteor Studio, 페이지 맨 위로",
    mainNav: "섹션",
    language: "언어",
    newTab: "새 탭에서 열림",
  },
  nav: {
    about: "소개",
    games: "대표작",
  },
  hero: {
    lead: "한순간의 빛, 긴 여운.",
    cta: "대표작 보기",
    nowLabel: "개발 중",
  },
  about: {
    heading: "소개",
    statement: ["규칙은 단순하게,", "손맛은 묵직하게."],
    detail: ["Blue Meteor Studio는 누구나 금방 익히는 규칙에서 출발해,", "쉽게 손을 놓을 수 없는 게임을 만듭니다."],
  },
  games: {
    heading: "대표작",
    status: "개발 중",
    soon: "자세한 내용은 추후 공개합니다.",
    carousel: "슬라이드 쇼",
    slide: "슬라이드",
    choose: "게임 고르기",
    stop: "슬라이드 쇼 멈추기",
    start: "슬라이드 쇼 재생",
  },
  footer: {
    tagline: "게임 개발사",
    site: "사이트",
    games: "게임",
    elsewhere: "채널",
    rights: "All rights reserved.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, ko };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}
