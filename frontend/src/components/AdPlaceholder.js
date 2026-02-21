import { useEffect, useRef } from 'react';

export function AdPlaceholder({ id, className = '', format = 'auto', slot, responsive = true }) {
  const adRef = useRef(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      if (adRef.current && window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      }
    } catch (e) {
      // AdSense may not be loaded yet or ad blocker active
    }
  }, []);

  return (
    <div
      id={id}
      data-testid={`ad-slot-${id}`}
      className={`overflow-hidden ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-5472655309688389"
        data-ad-slot={slot || ''}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}
