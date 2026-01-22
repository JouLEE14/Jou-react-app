// import { useState } from "react";
// import UserInfoPanel from "./UserInfoPanel";
// function UserCard({ name, email, age }) {
//   const [showInfo, setShowInfo] = useState(false);
//   const toggleInfo = () => {
//     setShowInfo(!showInfo);
//   };
//   return (
//     <div style={cardStyle}>
//       <h3>{name}</h3>
//       <button onClick={toggleInfo}>
//         {showInfo ? "Hide Info" : "Show Info"}
//       </button>
//       {showInfo && <UserInfoPanel email={email} age={age} />}
//     </div>
//   );
// }
// const cardStyle = {
//   border: "1px solid #ccc",
//   borderRadius: "8px",
//   padding: "1rem",
//   width: "250px",
//   marginBottom: "1rem",
// };

// export default UserCard;




//##################### Make User Card #######################

function UserCard({ user, onClick }) {
  return (
    <div onClick={() => onClick(user)} style={cardStyle}>
      <h3>{user.name}</h3>
      <p>Click for more info</p>
    </div>
  );
}
const cardStyle = {
  border: "1px solid #ccc",
  padding: "1rem",
  marginBottom: "1rem",
  cursor: "pointer",
};
export default UserCard;
