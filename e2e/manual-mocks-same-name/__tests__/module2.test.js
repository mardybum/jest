jest.mock('../src/module2');

test('module2 uses its own manual mock', () => {
  expect(require('../src/module2').name).toBe('mock2');
});
