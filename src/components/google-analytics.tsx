import Script from 'next/script'

const id = 'G-EFX7S3NF3L'

// Runs only on the live domain, so local builds do not count as visits.
// Page changes inside the site are tracked by GA's enhanced measurement.
const snippet = `
if (location.hostname === 'ganeshaampuh.online') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', '${id}');
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${id}';
  document.head.appendChild(s);
}`

export default function GoogleAnalytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {snippet}
    </Script>
  )
}
