import { CoordinatePipe } from './coordinate.pipe';

describe('CoordinatePipe', () => {
  it('formats coordinates to five decimal places', () => {
    expect(new CoordinatePipe().transform(19.076)).toBe('19.07600');
  });
});
