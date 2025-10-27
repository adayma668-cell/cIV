'use client';

import Script from 'next/script';

export function ApolloTracking() {
  return (
    <>
      {/* Google Analytics 4 (GA4) */}
      <Script
        src='https://www.googletagmanager.com/gtag/js?id=G-239LVXTJFE'
        strategy='afterInteractive'
        id='ga4-script'
      />
      <Script
        id='ga4-init'
        strategy='afterInteractive'
        dangerouslySetInnerHTML={{
          __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-239LVXTJFE');
          `,
        }}
      />

      {/* Apollo Tracking Script */}
      <Script
        id='apollo-init'
        strategy='afterInteractive'
        dangerouslySetInnerHTML={{
          __html: `
            function initApollo(){
              var n=Math.random().toString(36).substring(7),o=document.createElement("script");
              o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
              o.onload=function(){window.trackingFunctions.onLoad({appId:"68cc6c05ed9891001de61f2b"})},
              document.head.appendChild(o)
            }
            initApollo();
          `,
        }}
      />
    </>
  );
}
