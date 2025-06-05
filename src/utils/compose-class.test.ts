import composeClassNames from './compose-class';

describe('composeClassNames', () => {
  it('should return an empty string when no classes are provided', () => {
    expect(composeClassNames([])).toBe('');
  });

  it('should return a single class name when one valid class is provided', () => {
    expect(composeClassNames(['class1'])).toBe('class1');
  });

  it('should ignore falsy values', () => {
    expect(composeClassNames(['class1', false, undefined, 'class2'])).toBe('class1 class2');
  });

  it('should join multiple class names with a space', () => {
    expect(composeClassNames(['class1', 'class2', 'class3'])).toBe('class1 class2 class3');
  });
});
