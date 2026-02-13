import type { Photo } from "../services/api";

interface Props {
  photo: Photo;
  onClose: () => void;
}

export default function Lightbox({ photo, onClose }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div style={{ maxWidth: "90%", maxHeight: "90%" }}>
        <img
          src={photo.url}
          alt={photo.description}
          style={{ maxWidth: "100%", maxHeight: "80vh" }}
        />
        <div style={{ color: "white", marginTop: "10px" }}>
          <h3>{photo.creationTime}</h3>
          <p>{photo.description}</p>
        </div>
      </div>
    </div>
  );
}
