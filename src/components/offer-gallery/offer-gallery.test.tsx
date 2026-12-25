import { render, screen } from '@testing-library/react';
import { makeFakeFullOffer } from '../../utils/mocks';
import { OFFER_GALLERY_IMAGES_COUNT } from '../../const';
import OfferGallery from './offer-gallery';

describe('Component: OfferGallery', () => {
  it('should render no more images than the limit', () => {
    const images = Array.from(
      { length: OFFER_GALLERY_IMAGES_COUNT + 2 },
      (_, index) => `https://mock.com/hotel/${index}.jpg`,
    );
    const offer = { ...makeFakeFullOffer(), images };

    render(<OfferGallery offer={offer} />);

    const renderedImages = screen.getAllByAltText(`${offer.type} photo`);

    expect(renderedImages).toHaveLength(OFFER_GALLERY_IMAGES_COUNT);
    renderedImages.forEach((image, index) => {
      expect(image).toHaveAttribute('src', images[index]);
    });
  });
});
