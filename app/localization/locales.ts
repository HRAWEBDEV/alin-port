import { type TApiDictionary } from '@/app/utils/apiStaticTypes';
type TSupportedLocales = 'fa' | 'en' | 'ar' | 'tr';
type TSupportedLocalesAliases = keyof Omit<
 TApiDictionary,
 'id' | 'defaultValue'
>;
type TCalendarTypesDictionary = {
 [key in TSupportedCalendars]: string;
};

type TLocalesInfo = (typeof locales)[keyof typeof locales];
type TSupportedDirs = TLocalesInfo['dir'];
type TSupportedCalendars = TLocalesInfo['calendarType'];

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

export {
 locales,
 type TSupportedLocales,
 type TSupportedDirs,
 type TSupportedCalendars,
 type TCalendarTypesDictionary,
 type TSupportedLocalesAliases,
 type TLocalesInfo,
 matchAcceptedLanguage,
 supportedCallendarTypes,
};
