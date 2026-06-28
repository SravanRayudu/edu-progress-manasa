/**
 * @fileoverview Internal messaging service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { messages } from '../data/enterpriseData';

const BASE_URL = '/api/messages';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

let messagesStore = [...messages];

/**
 * Get inbox messages for a user.
 * @param {string} userEmail
 * @returns {Promise<Array>}
 */
export async function getInbox(userEmail) {
  await delay();
  return messagesStore.filter(
    (m) => m.to === userEmail || m.to === 'all',
  );
}

/**
 * Get sent messages for a user.
 * @param {string} userEmail
 * @returns {Promise<Array>}
 */
export async function getSent(userEmail) {
  await delay();
  return messagesStore.filter((m) => m.from === userEmail);
}

/**
 * Get unread message count for a user.
 * @param {string} userEmail
 * @returns {Promise<{count: number, messages: Array}>}
 */
export async function getUnread(userEmail) {
  await delay();
  const unread = messagesStore.filter(
    (m) => !m.read && (m.to === userEmail || m.to === 'all'),
  );
  return { count: unread.length, messages: unread };
}

/**
 * Send a new message.
 * @param {{ from: string, to: string, subject: string, body: string, category?: string }} data
 * @returns {Promise<object>}
 */
export async function send(data) {
  await delay();
  const newMessage = {
    id: `msg-${Date.now()}`,
    date: new Date().toISOString().replace('T', ' ').slice(0, 16),
    read: false,
    category: 'student',
    ...data,
  };
  messagesStore.push(newMessage);
  return newMessage;
}

/**
 * Mark a message as read.
 * @param {string} id
 * @returns {Promise<object|null>}
 */
export async function markAsRead(id) {
  await delay(100);
  const index = messagesStore.findIndex((m) => m.id === id);
  if (index === -1) return null;
  messagesStore[index] = { ...messagesStore[index], read: true };
  return messagesStore[index];
}
