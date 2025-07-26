import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#023599',
          backgroundImage: 'linear-gradient(135deg, #023599 0%, #05c387 100%)',
          color: 'white',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Logo/Brand */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: 40,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 'bold',
              color: '#05c387',
              marginRight: 20,
            }}
          >
            cIV
          </div>
        </div>

        {/* Main Heading */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 30,
            maxWidth: 900,
            lineHeight: 1.1,
          }}
        >
          AI-Powered GxP Validation
        </div>

        {/* Subheading */}
        <div
          style={{
            fontSize: 32,
            textAlign: 'center',
            opacity: 0.9,
            maxWidth: 800,
            marginBottom: 40,
          }}
        >
          90% Faster • 100% Compliant • Continuous Intelligence
        </div>

        {/* Bottom Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '16px 32px',
            borderRadius: '50px',
            fontSize: 24,
            fontWeight: '600',
          }}
        >
          Transform Your Validation Process
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
} 