import { useEffect } from 'react';

const PageMeta = ({ title, description }) => {
  const appName = import.meta.env.VITE_APP_NAME || 'Kocluk';

  useEffect(() => {
    // Update document title
    document.title = title ? `${title} | ${appName}` : appName;

    // Update meta description
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.content = description;
    }

    // Cleanup on unmount
    return () => {
      document.title = appName;
    };
  }, [title, description, appName]);

  return null;
};

export default PageMeta;
