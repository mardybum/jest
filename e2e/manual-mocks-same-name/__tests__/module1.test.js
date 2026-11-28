jest.mock('../src/module1');

test('module1 uses its own manual mock', () => {
  expect(require('../src/module1').name).toBe('mock1');
});
