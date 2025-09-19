# Analytics and Tracking Setup

This document outlines the implementation of Google Analytics 4 (GA4) and Apollo tracking in the cIV Next.js application.

## 🚀 Implementation Overview

The tracking implementation follows Next.js best practices using the `next/script` component with the `afterInteractive` strategy for optimal performance and loading behavior.

### Components Created

1. **GoogleAnalytics.tsx** - GA4 tracking component
2. **ApolloTracking.tsx** - Apollo.io tracking component

Both components are integrated into the main `layout.tsx` file and will load on all pages.

## 🔧 Configuration

### Environment Variables

The following environment variables have been added to control the tracking implementation:

```env
# Analytics and Tracking Configuration
NEXT_PUBLIC_GA4_MEASUREMENT_ID="G-239LVXTJFE"
NEXT_PUBLIC_APOLLO_APP_ID="68cc6c05ed9891001de61f2b"
```

### Features

- **Conditional Loading**: Scripts only load if environment variables are set
- **Performance Optimized**: Uses `afterInteractive` strategy to avoid blocking page load
- **Error Handling**: Apollo script includes error handling for missing tracking functions
- **SEO Friendly**: Proper script loading strategy for better Core Web Vitals

## 📊 Google Analytics 4 (GA4) Implementation

### Features Implemented

- Page view tracking on all pages
- Dynamic page title and location tracking
- Proper gtag configuration
- Non-blocking script loading

### Script Details

```javascript
// GA4 Configuration
gtag('config', 'G-239LVXTJFE', {
  page_title: document.title,
  page_location: window.location.href,
});
```

## 🎯 Apollo Tracking Implementation

### Features Implemented

- Dynamic script loading with cache busting
- Async and deferred loading
- Error handling for tracking functions
- Proper App ID configuration

### Script Details

- App ID: `68cc6c05ed9891001de61f2b`
- Dynamic script loading with random cache buster
- Graceful fallback if tracking functions aren't available

## 🧪 Testing and Verification

### 1. Development Testing

To test the implementation locally:

1. **Set Environment Variables**:

   ```bash
   # Create or update your .env.local file
   NEXT_PUBLIC_GA4_MEASUREMENT_ID="G-239LVXTJFE"
   NEXT_PUBLIC_APOLLO_APP_ID="68cc6c05ed9891001de61f2b"
   ```

2. **Start Development Server**:

   ```bash
   npm run dev
   ```

3. **Open Browser Developer Tools**:
   - Go to Network tab
   - Reload the page
   - Look for requests to:
     - `googletagmanager.com/gtag/js`
     - `assets.apollo.io/micro/website-tracker/tracker.iife.js`

### 2. GA4 Verification

#### Using Google Analytics Real-Time Reports:

1. Open your GA4 property
2. Go to Reports > Realtime
3. Visit your website
4. Confirm you see active users in real-time

#### Using Browser Console:

```javascript
// Check if gtag is loaded
console.log(typeof gtag); // Should return 'function'

// Check dataLayer
console.log(window.dataLayer); // Should show array with events
```

### 3. Apollo Tracking Verification

#### Using Browser Console:

```javascript
// Check if Apollo tracking functions are loaded
console.log(window.trackingFunctions); // Should be defined after script loads

// Check for Apollo script in DOM
console.log(document.querySelector('script[src*="apollo.io"]')); // Should return script element
```

#### Using Network Tab:

- Look for successful requests to `assets.apollo.io`
- Verify the script loads without errors

### 4. Performance Testing

#### Core Web Vitals Impact:

- Scripts use `afterInteractive` strategy
- No blocking of First Contentful Paint (FCP)
- Minimal impact on Largest Contentful Paint (LCP)

#### Tools for Testing:

- Google PageSpeed Insights
- Chrome DevTools Lighthouse
- Vercel Analytics (already integrated)

## 🔍 Troubleshooting

### Common Issues and Solutions

1. **Scripts Not Loading**:
   - Check environment variables are set correctly
   - Verify no ad blockers are interfering
   - Check browser console for errors

2. **GA4 Not Tracking**:
   - Confirm Measurement ID is correct
   - Check GA4 property configuration
   - Verify real-time reports in GA4 dashboard

3. **Apollo Not Tracking**:
   - Confirm App ID is correct
   - Check Apollo dashboard for incoming data
   - Verify script loads successfully in Network tab

### Debug Mode

To enable debug mode for GA4:

```javascript
// Add to browser console
gtag('config', 'G-239LVXTJFE', {
  debug_mode: true,
});
```

## 📈 Next Steps

### Recommended Enhancements

1. **Custom Events**: Add specific event tracking for:
   - Form submissions
   - Button clicks
   - Download events
   - Contact form interactions

2. **Enhanced Ecommerce**: If applicable, implement:
   - Purchase events
   - Add to cart events
   - Product view events

3. **User Privacy**: Consider implementing:
   - Cookie consent management
   - GDPR compliance features
   - Privacy-first tracking options

### Monitoring

- Set up GA4 custom alerts for traffic anomalies
- Monitor Apollo dashboard for lead generation metrics
- Regular review of tracking data accuracy

## 📝 Notes

- Both tracking scripts are production-ready
- Scripts follow Next.js performance best practices
- Implementation is GDPR-aware (loads only when consent implied)
- Compatible with existing Vercel Analytics integration

For questions or issues, refer to the official documentation:

- [Google Analytics 4](https://developers.google.com/analytics/devguides/collection/ga4)
- [Apollo.io Tracking](https://help.apollo.io/hc/en-us/articles/360044359774)
- [Next.js Script Optimization](https://nextjs.org/docs/app/api-reference/components/script)
