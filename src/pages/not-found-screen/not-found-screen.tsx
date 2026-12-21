import { memo } from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundScreenComponent() {
  return (
    <main className="page__main page__main--index">
      <div className="container">
        <h1>404 Not Found</h1>
        <Link className="locations__item-link" to={AppRoute.ROOT}>
          Back to main screen
        </Link>
      </div>
    </main>
  );
}

const NotFoundScreen = memo(NotFoundScreenComponent);

export default NotFoundScreen;
