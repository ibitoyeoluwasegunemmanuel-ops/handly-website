import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'HANDLY — Discover services, businesses and products near you';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px',
      color: '#ffffff',
      background: 'linear-gradient(135deg, #082b25 0%, #0e5944 65%, #0f766e 100%)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{ width: 58, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 16, background: '#34d399', color: '#082b25', fontSize: 34, fontWeight: 800 }}>H</div>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 3 }}>HANDLY</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08 }}>Find help. Discover businesses. Buy local.</div>
        <div style={{ marginTop: 28, fontSize: 28, color: '#d1fae5' }}>Services • Local businesses • Product listings</div>
      </div>
      <div style={{ fontSize: 21, color: '#a7f3d0' }}>Nearby discovery · Escrow-supported transactions for eligible activity</div>
    </div>,
    { ...size }
  );
}
