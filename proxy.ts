import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
 locales,
 type TSupportedLocales,
} from './app/localization/locales';

const LOCALE_COOKIE_NAME = 'user-locale';
const supportedLocaleKeys = Object.keys(locales) as TSupportedLocales[];
const defaultLocale: TSupportedLocales = supportedLocaleKeys[0]; // 'fa'

function isLocaleValid(value: string | null | undefined): value is TSupportedLocales {
 return typeof value === 'string' && supportedLocaleKeys.includes(value as TSupportedLocales);
}

function ignorePath(path: string): boolean {
 const targetPaths = ['/api', '/static'];
 return path.includes('.') || targetPaths.some((item) => path.startsWith(item));
}

function getUserLocale(cookies: NextRequest['cookies']): TSupportedLocales {
 const userLocale = cookies.get(LOCALE_COOKIE_NAME);
 if (isLocaleValid(userLocale?.value)) return userLocale!.value;
 return defaultLocale;
}

export async function proxy(req: NextRequest) {
 const path = req.nextUrl.pathname;
 if (ignorePath(path)) return;
 const pathSegments = path.split('/');
 // check for valid user locale
 if (!isLocaleValid(pathSegments[1])) {
  req.nextUrl.pathname = `/${getUserLocale(req.cookies)}${path}`;
  return NextResponse.redirect(new URL(req.nextUrl, req.url));
 }
}

export const config = {
 matcher: ['/((?!_next).*)'],
};
