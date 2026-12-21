import { memo } from 'react';

function LoadingScreenComponent() {
  return <p>Loading ...</p>;
}

const LoadingScreen = memo(LoadingScreenComponent);

export default LoadingScreen;
