'use client';

import React from 'react';
import { MediaLibrary } from './MediaLibrary';
import { PageHead } from './ui';

export function MediaPage({ canWrite }: { canWrite: boolean }) {
  return (
    <>
      <PageHead title="Media library" description="Pictures and files used on the website. Upload once, reuse anywhere." />
      <div className="adm-card">
        <div className="adm-card-body">
          <MediaLibrary canWrite={canWrite} />
        </div>
      </div>
    </>
  );
}
