import { Suspense } from 'react';
import LoginClient from './LoginClient';

export default function LoginPage() {
  // useSearchParams 在静态导出 (output: 'export') 下会触发 CSR bailout
  // Next 要求用 Suspense 包裹
  return (
    <Suspense fallback={null}>
      <LoginClient />
    </Suspense>
  );
}

