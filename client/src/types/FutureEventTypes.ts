export type FetchingFutureEventTypes = {
  id: number;
  name: string;
  event_start: string;
  event_end: string;
  bg_photo?: {
    url: string;
  };
};

export type FutureEventTypes = {
  id: number;
  name: string;
  event_start: string;
  event_end: string;
  bg_image?: string;
};
