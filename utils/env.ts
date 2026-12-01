import 'dotenv/config';

export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Copy .env.example to .env or configure the CI secret.`,
    );
  }
  return value;
}

export const appConfig = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  username: () => requiredEnv('E2E_USERNAME'),
  password: () => requiredEnv('E2E_PASSWORD'),
};
