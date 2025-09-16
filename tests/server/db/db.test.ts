import { expect, test, beforeAll, afterAll } from 'vitest';
import { useDb } from '~/server/db';
import { users, engagementEvents } from '~/server/db/schema';
import { eq } from 'drizzle-orm';

const db = useDb();

beforeAll(async () => {
  // Clear tables before tests
  await db.delete(users);
  await db.delete(engagementEvents);
});

afterAll(async () => {
  // Clean up after tests
  await db.delete(users);
  await db.delete(engagementEvents);
});

test('should insert a user into the database', async () => {
  const newUser = await db.insert(users).values({
    email: 'test@example.com',
    authProvider: 'test',
    createdAt: new Date().toISOString(),
  }).returning().get();

  expect(newUser).toBeDefined();
  expect(newUser.email).toBe('test@example.com');
});

test('should insert an engagement event into the database', async () => {
  const newUser = await db.insert(users).values({
    email: 'event@example.com',
    authProvider: 'test',
    createdAt: new Date().toISOString(),
  }).returning().get();

  const newEvent = await db.insert(engagementEvents).values({
    userId: newUser.id,
    eventName: 'test_event',
    createdAt: new Date().toISOString(),
  }).returning().get();

  expect(newEvent).toBeDefined();
  expect(newEvent.eventName).toBe('test_event');
});
