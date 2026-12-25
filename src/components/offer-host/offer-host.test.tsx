import { render, screen } from '@testing-library/react';
import { makeFakeFullOffer } from '../../utils/mocks';
import OfferHost from './offer-host';

describe('Component: OfferHost', () => {
  it('should render correctly when host is pro', () => {
    const offer = makeFakeFullOffer();

    render(<OfferHost offer={offer} />);

    expect(screen.getByText('Meet the host')).toBeInTheDocument();
    expect(screen.getByText(offer.host.name)).toBeInTheDocument();
    expect(screen.getByText(offer.description)).toBeInTheDocument();
    expect(screen.getByAltText('Host avatar')).toHaveAttribute(
      'src',
      offer.host.avatarUrl,
    );
    expect(screen.getByText('Pro')).toBeInTheDocument();
  });

  it('should not render pro status when host is not pro', () => {
    const offer = makeFakeFullOffer();

    render(
      <OfferHost
        offer={{ ...offer, host: { ...offer.host, isPro: false } }}
      />,
    );

    expect(screen.queryByText('Pro')).not.toBeInTheDocument();
  });
});
