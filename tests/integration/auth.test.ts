import { expect, test } from 'vitest';

test('Authentication flow integration test', async () => {
  // Simulate sign-in initiation
  const signinResponse = await fetch('http://localhost:3000/api/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ provider: 'google' })
  });
  expect(signinResponse.status).toBe(200);

  // Simulate callback (this would typically involve a redirect from the auth provider)
  const callbackResponse = await fetch('http://localhost:3000/api/auth/callback');
  expect(callbackResponse.status).toBe(200);

  // Simulate session check
  const sessionResponse = await fetch('http://localhost:3000/api/auth/session');
  expect(sessionResponse.status).toBe(200);
  const sessionData = await sessionResponse.json();
  expect(sessionData.user).toBeDefined();

  // Simulate sign-out
  const signoutResponse = await fetch('http://localhost:3000/api/auth/signout', {
    method: 'POST'
  });
  expect(signoutResponse.status).toBe(200);
});
