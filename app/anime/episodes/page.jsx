import { Suspense } from 'react';
import EpisodesClient from './EpisodesClient';

export default function EpisodesPage() {
  // useSearchParams 在静态导出 (output: 'export') 下会触发 CSR bailout
  // Next 要求用 Suspense 包裹
  return (
    <Suspense fallback={null}>
      <EpisodesClient />
    </Suspense>
  );
}


