import { useCallback, memo } from 'react';
import { useAppDispatch } from '../../hooks';
import { fetchOffersAction } from '../../store/api-actions';

function ErrorScreenComponent() {
  const dispatch = useAppDispatch();
  const onReloadClick = useCallback(() => {
    dispatch(fetchOffersAction());
  }, [dispatch]);

  return (
    <>
      <p>Failed to load rental offers</p>
      <button onClick={onReloadClick} type="button">
        Try again
      </button>
    </>
  );
}

const ErrorScreen = memo(ErrorScreenComponent);

export default ErrorScreen;
