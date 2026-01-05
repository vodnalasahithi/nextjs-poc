
// jest.setup.ts
import '@testing-library/jest-dom';

console.log('jest.setup.ts loaded');

if (!(global as any).fetch) {
  (global as any).fetch = jest.fn(() =>
    Promise.reject(new Error('fetch not mocked'))
  );
}

afterEach(() => {
  jest.clearAllMocks();
  jest.restoreAllMocks();
});
