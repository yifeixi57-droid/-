export interface VideoDetails {
  positioning: string;
  judgment: string;
  solution: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle?: string;
  link: string;
  tag?: string;
  img: string;
  className?: string;
  details?: VideoDetails;
}
