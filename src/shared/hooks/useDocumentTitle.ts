import { useEffect } from 'react';

const SITE_SUFFIX = 'Skybook';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title.includes(SITE_SUFFIX) ? title : `${title} — ${SITE_SUFFIX}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
