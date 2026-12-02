'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function SocialAvatar({
  platform,
  profileImage,
}: {
  platform: string;
  profileImage: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className="relative block h-full w-full overflow-hidden rounded-full">
      <Image
        src={profileImage}
        alt=""
        aria-hidden="true"
        width={320}
        height={320}
        className="absolute inset-0 h-full w-full rounded-full object-cover"
      />
      <img
        ref={imageRef}
        src={`/api/social-avatars/${platform.toLowerCase()}`}
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full rounded-full object-cover transition-opacity ${loaded && !failed ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
}
