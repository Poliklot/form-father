import type { Config } from 'jest';

const config: Config = {
	preset: 'ts-jest',
	testEnvironment: "<rootDir>/jest.environment.cjs",
	roots: ['<rootDir>/src', '<rootDir>/__tests__'],

	moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

	transform: {
		'^.+\\.tsx?$': [
			'ts-jest',
			{
				tsconfig: '<rootDir>/tsconfig.jest.json',
			},
		],
	},

	modulePathIgnorePatterns: ['<rootDir>/package/'],
	testPathIgnorePatterns: ['<rootDir>/package/'],
	coverageThreshold: {
		global: {
			statements: 98,
			branches: 86,
			functions: 93,
			lines: 100,
		},
	},
};

export default config;
