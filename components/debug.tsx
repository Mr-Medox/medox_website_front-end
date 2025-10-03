'use client';

import React from 'react';

const Debug: React.FC = () => {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded text-xs z-50">
      <div>Client: {isClient ? 'Yes' : 'No'}</div>
      <div>Window: {typeof window !== 'undefined' ? 'Yes' : 'No'}</div>
      <div>Document: {typeof document !== 'undefined' ? 'Yes' : 'No'}</div>
    </div>
  );
};

export default Debug;
