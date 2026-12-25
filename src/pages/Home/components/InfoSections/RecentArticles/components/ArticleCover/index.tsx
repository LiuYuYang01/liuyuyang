import { useState } from 'react';
import { FiFileText } from 'react-icons/fi';

export function ArticleCover({ src }: { src: string }) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc === src) {
    return (
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_30%_20%,#d7a35b22,transparent_75%)] text-[#d7a35b]/45">
        <FiFileText className="size-7" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailedSrc(src)}
      decoding="async" className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
    />
  );
}
