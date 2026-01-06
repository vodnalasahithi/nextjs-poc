
// jest.config.ts
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jest-environment-jsdom',         
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],    
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

moduleNameMapper: {
    // '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // '^@/(.*)$': '<rootDir>/src/$1',       // supports "@/components/..."
    // '^@/src/(.*)$': '<rootDir>/src/$1',   // supports "@/src/components/..."
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
  },

 
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  roots: ['<rootDir>/src'], 
};

export default config;
