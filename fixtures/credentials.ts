export function saucePassword(): string {
  const password = process.env.SAUCE_PASSWORD;
  if (!password) {
    throw new Error('SAUCE_PASSWORD is not set. Copy .env.example to .env and fill it in.');
  }
  return password;
}
