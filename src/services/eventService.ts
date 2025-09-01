// import axios from 'axios';
// import { type Event } from '../types/Event';

// const API_URL = 'http://localhost:5000/events';

// export const getEvents = async (): Promise<Event[]> => {
//   const response = await axios.get(API_URL);
//   return response.data;
// };

// export const createEvent = async (eventData: Omit<Event, 'id'>) => {
//   const response = await axios.post(API_URL, eventData);
//   return response.data;
// };

// export const updateEvent = async (event: Event) => {
//   const response = await axios.put(`${API_URL}/${event.id}`, event);
//   return response.data;
// };

// export const deleteEvent = async (id: number) => {
//   await axios.delete(`${API_URL}/${id}`);
// };

import axios from 'axios';
import type { Event } from '../types/Event';

const API_URL = 'http://localhost:3000/events';

export type EventQuery = {
  q?: string;            // full-text search
  _page?: number;
  _limit?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
  date_gte?: string;     // date range start (json-server supports _gte/_lte for numeric/date-like)
  date_lte?: string;
  [key: string]: unknown;
};

export const getEvents = async (params: EventQuery = {}): Promise<{ data: Event[]; total: number }> => {
  const response = await axios.get<Event[]>(API_URL, { params, validateStatus: () => true });
  const total = parseInt(response.headers['x-total-count'] || '0', 10);
  return { data: response.data, total };
};

export const createEvent = async (eventData: Omit<Event, 'id'>) => {
  const response = await axios.post(API_URL, eventData);
  return response.data;
};

// export const updateEvent = async (id: number, eventData: Partial<Event>) => {
//   const response = await axios.patch(`${API_URL}/${id}`, eventData);
//   return response.data;
// };

export const updateEvent = async (event: Event) => {
  const response = await axios.put(`${API_URL}/${event.id}`, event);
  return response.data;
};

export const deleteEvent = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};
