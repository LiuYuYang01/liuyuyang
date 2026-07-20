export interface Milestone {
  id: number;
  eventDate: number;
  title: string;
  description: string | null;
  image?: string;
  tags: string[];
}
