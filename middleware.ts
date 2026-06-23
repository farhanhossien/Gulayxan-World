import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['uz', 'en'],

  // Used when no locale matches
  defaultLocale: 'uz',
  
  // Set to false if you don't want to prefix the default locale
  localePrefix: 'always'
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(uz|en)/:path*']
};
