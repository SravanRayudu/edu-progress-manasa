/**
 * @fileoverview Calendar event management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { calendarEvents } from '../data/enterpriseData';
import { upcomingEvents } from '../data/mockData';

const BASE_URL = '/api/calendar';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

let eventsStore = [...calendarEvents];

/**
 * Get all calendar events.
 * @returns {Promise<Array>}
 */
export async function getEvents() {
  await delay();
  return [...eventsStore];
}

/**
 * Get events for a specific date.
 * @param {string} date - Date string in YYYY-MM-DD format
 * @returns {Promise<Array>}
 */
export async function getEventsByDate(date) {
  await delay();
  return eventsStore.filter((e) => e.date === date);
}

/**
 * Get events filtered by type.
 * @param {string} type - Event type (exam, assignment, holiday, meeting, birthday, system, academic)
 * @returns {Promise<Array>}
 */
export async function getEventsByType(type) {
  await delay();
  return eventsStore.filter((e) => e.type === type);
}

/**
 * Create a new calendar event.
 * @param {{ title: string, date: string, time: string, type: string, color?: string }} data
 * @returns {Promise<object>}
 */
export async function createEvent(data) {
  await delay();
  const newEvent = {
    id: `cal-${Date.now()}`,
    color: 'blue',
    ...data,
  };
  eventsStore.push(newEvent);
  return newEvent;
}
