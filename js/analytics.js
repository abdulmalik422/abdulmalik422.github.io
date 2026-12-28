(function () {
    const GA_MEASUREMENT_ID = 'G-RJW46PX67M';

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(gaScript);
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
