import { slugify } from './slugify';

describe('slugify', () => {
  it('retire les accents et les espaces', () => {
    expect(slugify('Robe fleurie d’été')).toBe('robe-fleurie-d-ete');
  });
});
