module.exports = {
  testEnvironment: 'node',
  rootDir: './',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/test/tsconfig.json' }],
  },
  setupFilesAfterEnv: ['<rootDir>/test/jest.setup.ts'],
};
