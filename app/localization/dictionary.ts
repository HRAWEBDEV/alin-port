import 'server-only';
import { type TSupportedLocales } from './locales';

type TDictionary = {
 [key: string]: any;
};

const getDictionary = async ({
 locale,
 path,
}: {
 locale: TSupportedLocales;
 path: string;
}): Promise<TDictionary> => {
 return import(`./dictionaries/${path}/${locale}.json`).then(
  (module) => module.default
 );
};

export { getDictionary, type TDictionary };
