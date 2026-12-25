import { render, screen } from '@testing-library/react';
import { createMemoryHistory } from 'history';
import { Route, Routes } from 'react-router-dom';
import HistoryRouter from './history-route';

describe('Component: HistoryRouter', () => {
  it('should render the route that matches history location', () => {
    const history = createMemoryHistory();
    history.push('/second');

    render(
      <HistoryRouter history={history}>
        <Routes>
          <Route path="/" element={<p>First page</p>} />
          <Route path="/second" element={<p>Second page</p>} />
        </Routes>
      </HistoryRouter>,
    );

    expect(screen.getByText('Second page')).toBeInTheDocument();
    expect(screen.queryByText('First page')).not.toBeInTheDocument();
  });
});
