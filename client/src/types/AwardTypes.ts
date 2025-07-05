
export interface FetchingAwardItemTypes {
  id: number;
  documentId: string;
  from: string;
  title: string;
  year: string;
  media?: {
    url: string;
  } | null;
}

export type AwardsTypes = {
  id: number;
  from: string;
  title: string;
  year: string;
  mediaUrl?: string | null;
};
