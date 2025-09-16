import { defineEventHandler } from 'h3';
import { useDb } from '~/server/db';
import { users, engagementEvents } from '~/server/db/schema';

export default defineEventHandler(async () => {
  const db = useDb();
  const totalUsers = await db.select().from(users).execute();
  const totalEvents = await db.select().from(engagementEvents).execute();

  return {
    totalUsers: totalUsers.length,
    totalEvents: totalEvents.length,
  };
});
