/**
 * @fileoverview Notification management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { notifications } from '../data/enterpriseData';

const BASE_URL = '/api/notifications';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

let notificationsStore = [...notifications];

/**
 * Get all notifications.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...notificationsStore];
}

/**
 * Get unread notifications only.
 * @returns {Promise<Array>}
 */
export async function getUnread() {
  await delay();
  return notificationsStore.filter((n) => !n.read);
}

/**
 * Mark a single notification as read.
 * @param {string} id
 * @returns {Promise<object|null>}
 */
export async function markAsRead(id) {
  await delay(100);
  const index = notificationsStore.findIndex((n) => n.id === id);
  if (index === -1) return null;
  notificationsStore[index] = { ...notificationsStore[index], read: true };
  return notificationsStore[index];
}

/**
 * Mark all notifications as read.
 * @returns {Promise<{success: boolean, count: number}>}
 */
export async function markAllRead() {
  await delay(100);
  let count = 0;
  notificationsStore = notificationsStore.map((n) => {
    if (!n.read) {
      count++;
      return { ...n, read: true };
    }
    return n;
  });
  return { success: true, count };
}

/**
 * Get notification statistics.
 * @returns {Promise<object>}
 */
export async function getStats() {
  await delay();
  const total = notificationsStore.length;
  const unread = notificationsStore.filter((n) => !n.read).length;
  const byCategory = notificationsStore.reduce((acc, n) => {
    acc[n.category] = (acc[n.category] || 0) + 1;
    return acc;
  }, {});

  return {
    total,
    unread,
    read: total - unread,
    byCategory,
  };
}
