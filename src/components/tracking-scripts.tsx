'use client';

import Script from 'next/script';

type TrackingScriptsProps = {
  script: string;
};

export function TrackingScripts({ script }: TrackingScriptsProps) {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
