import type { Photo } from "../services/api";

interface Props {
  photo: Photo;
  onClick: () => void;
}

export default function PhotoItem({ photo, onClick }: Props) {
  return (
    <div onClick={onClick} style={{ cursor: "pointer" }}>
      <img
        src={photo.url}
        alt={photo.description}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <div style={{ padding: "4px 0" }}>
        <strong>{photo.creationTime}</strong>
        <p>{photo.description}</p>
      </div>
    </div>
  );
}
