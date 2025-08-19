module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  transform: { '^.+\\.(js|ts|tsx)$': 'babel-jest' },
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' }
};
