type TLocalesInfo = (typeof locales)[keyof typeof locales];
type TSupportedDirs = TLocalesInfo['dir'];
type TSupportedCalendars = TLocalesInfo['calendarType'];
type TSupportedLocales = keyof typeof locales;
type TCalendarTypesDictionary = {
 [key in TSupportedCalendars]: string;
};

const locales = {
 fa: {
  short: 'فا',
  long: 'فارسی',
  dir: 'rtl',
  extension: 'IR',
  calendarType: 'jalali',
  apiAlias: 'persian',
  timezone: 'Asia/Tehran',
  country: 'iran',
 },
 en: {
  short: 'en',
  long: 'english',
  dir: 'ltr',
  extension: 'US',
  calendarType: 'gregorian',
  apiAlias: 'english',
  timezone: '',
  country: '',
 },
 ar: {
  short: 'ar',
  long: 'arabic',
  dir: 'rtl',
  extension: 'SD',
  calendarType: 'gregorian',
  apiAlias: 'arabic',
  timezone: '',
  country: '',
 },
 tr: {
  short: 'tr',
  long: 'turkish',
  dir: 'ltr',
  extension: 'TR',
  calendarType: 'gregorian',
  apiAlias: 'turkish',
  timezone: '',
  country: '',
 },
} as const;

const supportedCallendarTypes = Object.keys(locales).reduce((acc, cur) => {
 const currentLocale = locales[cur as TSupportedLocales];
 const currentCalendarType = currentLocale.calendarType;
 const isUnique = !acc.some((item) => item === currentCalendarType);
 return isUnique ? [...acc, currentCalendarType] : acc;
}, [] as TSupportedCalendars[]);

const supportedLocales = Object.keys(locales) as TSupportedLocales[];

const matchAcceptedLanguage = (
 acceptedLangugeHeader: string | null,
): TSupportedLocales => {
 const fallBackLocale = (Object.keys(locales) as TSupportedLocales[])[0];
 if (!acceptedLangugeHeader) return fallBackLocale;
 const acceptedLanguage = acceptedLangugeHeader
  .split(';')[0]
  .split(',')[0]
  .split('-')[0]
  .trim();
 const matchLang = Object.keys(locales).some(
  (locale) => locale == acceptedLanguage,
 );
 return matchLang ? (acceptedLanguage as TSupportedLocales) : fallBackLocale;
};

function isUserLocaleValid(item: string | null): boolean {
 if (!item) return false;
 return supportedLocales.includes(item as TSupportedLocales);
}

export {
 type TSupportedLocales,
 type TSupportedDirs,
 type TSupportedCalendars,
 type TCalendarTypesDictionary,
 type TLocalesInfo,
 locales,
 supportedLocales,
 supportedCallendarTypes,
 isUserLocaleValid,
 matchAcceptedLanguage,
};
