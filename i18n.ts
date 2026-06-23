import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';

const locales = ['uz', 'en'];

export default getRequestConfig(async ({locale}) => {
  const currentLocale = locale || 'uz';
  if (!locales.includes(currentLocale as any)) notFound();

  return {
    locale: currentLocale,
    messages: (await import(`./messages/${currentLocale}.json`)).default
  };
});
