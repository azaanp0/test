import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'سحر | عطور وجمال فاخر'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0A0A',
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column',
          fontFamily: 'serif',
        }}
      >
        <div style={{ color: '#C9A84C', fontSize: 100, fontStyle: 'italic', marginBottom: 16 }}>Sahr</div>
        <div style={{ color: 'rgba(201,168,76,0.6)', fontSize: 28, letterSpacing: 12 }}>سحر</div>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18, marginTop: 20, letterSpacing: 6 }}>
          LUXURY BEAUTY · ARABIC HERITAGE
        </div>
      </div>
    ),
    { ...size }
  )
}
