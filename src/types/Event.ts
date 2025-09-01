export type Event = {
  location: unknown;
  id: number;
  title: string;
  description: string;
  date: string;
  userId?: number;
  createdBy?: number;
};
