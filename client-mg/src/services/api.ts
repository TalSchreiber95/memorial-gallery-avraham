export interface Photo {
  id: string;
  url: string;
  width: number;
  height: number;
  description: string;
  creationTime: string;
}

export const fetchPhotos = async (): Promise<Photo[]> => {
  const res = await fetch("/.netlify/functions/fetchPhotos");
  if (!res.ok) {
    throw new Error("Failed to fetch photos");
  }
  return res.json();
};
