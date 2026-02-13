import { useEffect, useState } from "react";
import { fetchPhotos } from "../services/api";
import type { Photo } from "../services/api";
import PhotoItem from "./PhotoItem";
import Lightbox from "./Lightbox";

export default function Gallery() {
          const [photos, setPhotos] = useState<Photo[]>([]);
          const [selected, setSelected] = useState<Photo | null>(null);

          useEffect(() => {
                    fetchPhotos().then(setPhotos).catch(console.error);
          }, []);

          return (
                    <>
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "16px", }}>
                                        {photos.map((photo) => (
                                                  <PhotoItem key={photo.id}
                                                            photo={photo}
                                                            onClick={() => setSelected(photo)}
                                                  />
                                        ))}
                              </div>

                              {selected && (
                                        <Lightbox
                                                  photo={selected}
                                                  onClose={() => setSelected(null)}
                                        />
                              )}
                    </>
          );
}
