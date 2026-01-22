import { useState } from "react";
function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)} style={{background:"black",color:"white", padding:"5px", paddingRight:"30px", paddingLeft:"20px", borderRadius:"10px",borderColor:"white"}}>
      {liked ? "♥ Liked" : "♡ Like"}
    </button>
  );
}
export default LikeButton;
