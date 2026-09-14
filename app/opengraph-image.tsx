import { ImageResponse } from 'next/og';

export const alt = 'Tushar Kumar — Python Backend Engineer and AI/ML Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'center',
          background: '#050505',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          justifyContent: 'center',
          padding: 80,
          width: '100%',
        }}
      >
        <div style={{ color: '#a3a3a3', fontSize: 30, letterSpacing: 8, textTransform: 'uppercase' }}>
          Portfolio
        </div>
        <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -4, marginTop: 28 }}>
          Tushar Kumar
        </div>
        <div style={{ color: '#d4d4d4', fontSize: 36, marginTop: 28 }}>
          Python Backend Engineer · AI/ML Developer
        </div>
        <div style={{ background: '#ffffff', height: 3, marginTop: 52, width: 160 }} />
      </div>
    ),
    size
  );
}
