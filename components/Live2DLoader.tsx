'use client';

import Script from 'next/script';

export default function Live2DLoader() {
  return (
    <>
      {/* 1. Load PIXI */}
      <Script 
        src="/static/libs/pixi.min.js" 
        strategy="beforeInteractive" 
      />

      {/* 2. Set PIXI Global (Inline Script) */}
      <Script id="pixi-global" strategy="beforeInteractive">
        {`
          if (typeof window !== 'undefined') {
            window.PIXI = PIXI;
            console.log('PIXI loaded globally');
          }
        `}
      </Script>

      {/* 3. Load Cubism 2 Runtime */}
      <Script 
        src="/static/libs/live2d.min.js" 
        strategy="afterInteractive"
        onLoad={() => console.log('Live2D Cubism 2 runtime loaded')}
      />

      {/* 4. Load Cubism 4 Core */}
      <Script 
        src="/static/libs/live2dcubismcore.min.js" 
        strategy="afterInteractive"
        onLoad={() => console.log('Live2D Cubism 4 core loaded')}
      />

      {/* 5. Load PIXI Plugin */}
      {/* We use onLoad here to check status, ensuring previous scripts ran */}
      <Script 
        src="/static/libs/index.min.js" 
        strategy="afterInteractive"
        onLoad={() => {
          // @ts-ignore
          if (typeof window.PIXI && typeof window.PIXI.live2d !== 'undefined') {
            console.log('PIXI.live2d.Live2DModel is available');
          } else {
            console.error('PIXI.live2d failed to load');
          }
        }}
      />

      {/* 6. Load Manager and Init Scripts */}
      {/* Depending on how your script.js works, you might want 'lazyOnload' 
          so it doesn't block the main page UI */}
      <Script src="/static/live2d.js" strategy="lazyOnload" />
      <Script src="/static/live2d-init.js" strategy="lazyOnload" />
      <Script src="/static/script.js" strategy="lazyOnload" />
    </>
  );
}