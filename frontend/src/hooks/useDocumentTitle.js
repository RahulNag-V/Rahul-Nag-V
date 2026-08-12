import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | NetSentinel` : 'NetSentinel | Network Security Analysis';
  }, [title]);
}
