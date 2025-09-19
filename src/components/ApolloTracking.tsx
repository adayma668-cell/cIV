'use client';

import Script from 'next/script';

interface ApolloTrackingProps {
  appId: string;
}

export default function ApolloTracking({ appId }: ApolloTrackingProps) {
  return (
    <Script
      id="apollo-tracking"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          function initApollo() {
            var n = Math.random().toString(36).substring(7);
            var o = document.createElement("script");
            o.src = "https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=" + n;
            o.async = true;
            o.defer = true;
            o.onload = function() {
              if (window.trackingFunctions && window.trackingFunctions.onLoad) {
                window.trackingFunctions.onLoad({ appId: "${appId}" });
              }
            };
            document.head.appendChild(o);
          }
          initApollo();
        `,
      }}
    />
  );
}
