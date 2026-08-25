import { useEffect, useState, type ComponentType } from 'react';

// Renders nothing until after mount, preserving client:only semantics while
// letting the island use client:idle so its JS fetch does not race the LCP.
export function clientOnly<P extends object>(Component: ComponentType<P>) {
  return function ClientOnly(props: P) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) {
      return null;
    }
    return <Component {...props} />;
  };
}
