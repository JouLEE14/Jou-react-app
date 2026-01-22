import LikeButton from "./LikeButton";

function Box({ title, color }) {
  const BoxStyle = {
    backgroundColor: color,
    padding: "10px",
    marginBottom: "10px",
    color: "#fff",
    borderRadius: "8px",
    // textAlign:"center"
  };

  return (
    <div style={BoxStyle}>
      <h2>{title}</h2>
      <p>This is a reusable component</p>
      <LikeButton>

      </LikeButton>
    </div>
  );
}

export default Box;
