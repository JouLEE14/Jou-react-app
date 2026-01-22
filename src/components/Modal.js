// function Modal({ isOpen, onClose, children }) {
//   if (!isOpen) return null;
//   return (
//     <div style={overlay}>
//       <div style={box}>
//         {children}
//         <button onClick={onClose}>Close</button>
//       </div>
//     </div>
//   );
// }

// const overlay = {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: "rgba(0,0,0,0.3)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
// };

// const box = {
//   background: "white",
//   padding: "1rem",
//   border: "1px solid #ccc",
// };
// export default Modal;

function Modal({ isOpen, onClose, name }) {
  if (!isOpen) return null;
  return (
    <div style={overlay}>
      <div style={box}>
        <h2>User Name</h2>
        <p>{name}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: " rgba ( 0 , 0 , 0 , 0 . 5 ) ",
  display: " flex ",
  justifyContent: "center",
  alignItems: "center",
};
const box = { background: "#fff", padding: "1rem", minWidth: "200px" };
export default Modal;
