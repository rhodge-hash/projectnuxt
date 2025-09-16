import { defineEventHandler, readBody } from 'h3';
import { useDb } from '~/server/db';
import { engagementEvents } from '~/server/db/schema';

export default defineEventHandler(async (event) => {
  const db = useDb();
  const body = await readBody(event);
  const { eventName, userId } = body;

  if (!eventName) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Event name not specified',
    });
  }

  try {
    await db.insert(engagementEvents).values({
      eventName: eventName,
      userId: userId,
      createdAt: new Date().toISOString(),
    });
    return { status: 'success', message: `Event ${eventName} tracked` };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to track event ${eventName}: ${error.message}`,
    });
  }
});
