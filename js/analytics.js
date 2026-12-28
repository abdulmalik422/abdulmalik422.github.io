(function () {
    const GTM_ID = 'GTM-KZ987QPK';

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());

    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    document.head.appendChild(gtmScript);
})();

/**
 * Push custom portfolio interaction events to GTM / GA4 dataLayer.
 */
function trackPortfolioEvent(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params || {});
    } else {
        window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
    }
}
