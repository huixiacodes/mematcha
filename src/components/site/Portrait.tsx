'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { createAvatar } from '../avatar/createAvatar';
import { profile } from '@/data/content';

const ModelViewer = dynamic(() => import('../rb/ModelViewer'), { ssr: false });

/** the oval portrait: your photo if set, otherwise the 3D avatar sipping matcha */
export default function Portrait() {
  // build the avatar only in the browser, after hydration
  const [avatar, setAvatar] = useState<ReturnType<typeof createAvatar> | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only setup
    if (!profile.portrait) setAvatar(createAvatar());
  }, []);
  return (
    <div className="relative aspect-[0.66] h-full max-h-[680px] overflow-hidden rounded-full bg-[linear-gradient(180deg,#ffd3df_0%,#f6dbe4_38%,#dcefd9_100%)]">
      {profile.portrait ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.portrait} alt={profile.name} className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
      ) : (
        avatar && (
          <ModelViewer
            object={avatar.root}
            onFrame={(t) => avatar.update(t, 'idle')}
            width="100%"
            height="100%"
            environment="none"
            environmentIntensity={1.1}
            autoRotate={false}
            startAngle={-12}
            tilt={0}
            float={0}
            hoverTilt={0.12}
            fit={2.15}
            offsetY={-0.6}
            zoom={false}
            shadow={false}
            intro="rise"
          />
        )
      )}
    </div>
  );
}
