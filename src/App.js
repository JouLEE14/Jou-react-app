// import Header from "./components/Header";
// import Main from "./components/Main";
// import Footer from "./components/Footer";
// import Box from "./components/Box";
// import UserCard from "./components/UserCard";
// import TodoForm from "./components/TodoForm";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Modal from "./components/Modal";
// import { useState } from "react";

// function App() {
//   // modal at buttom
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   return (
//     <div>
//       {/* <Header /> */}

//       {/* <Main /> */}

//       {/* ############### Box ############### */}
//       {/* <Box title="Red Box" color="red" />

//       <Box title="Blue Box" color="blue" />

//       <Box title="Green Box" color="green" />

//       <Box title="Orange Box" color="orange" />

//       <Box title="Purple Box" color="purple" /> */}

//       {/* ############### UserInfoPanel, UserCard ############### */}
//       {/* <div
//         style={{
//           padding: "20px",
//           display: "flex",
//           gap: "20px",
//           borderRadius: "8px",
//         }}
//       >
//         <UserCard name="Alice" email="alice@example.com" age={28} />
//         <UserCard name="bob" email="bob@example.com" age={32} />
//         <UserCard name="sdf" email="sdf@example.com" age={33} />
//         <UserCard name="Bffob" email="Bffob@example.com" age={34} />
//         <UserCard name="Bssfob" email="Bssfob@example.com" age={32} />
//         <UserCard name="Bsfsfwob" email="Bsfsfwob@example.com" age={33} />
//         <UserCard name="wfwfs" email="wfwfs@example.com" age={32} />
//       </div> */}

//       {/* ############### TodoForm ############### */}
//       {/* <TodoForm /> */}

//       {/*############################# Navbar ###############*/}
//       {/* <div>
//         <Navbar />
//         <div style={{ display: "flex", height: "100vh" }}>
//           <main style={{ padding: "10px", flex: 1 }}>
//             <TodoForm />
//           </main>
//         </div>
//       </div> */}

//       {/*############################# Sidebar ###############*/}

//       {/* <Sidebar /> }
//       { Main content next to the sidebar
//             <main style={{ padding: "10px", flex: 1 }}>
//                 <TodoForm />
//             </main>
//         </div>
//         </div> */}

//         {/*############################# Modal ###############*/}
//       <div>
//         <Navbar />
//         <div style={{ display: "flex", height: "100vh" }}>
//           {/* Sidebar on the left */}
//           <Sidebar />

//           <main style={{ padding: "10px", flex: 1 }}>
//             <TodoForm />

//             <button onClick={() => setIsModalOpen(true)}>Open Modal</button>

//             <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
//               <h2>Hello!</h2>
//               <p>This is a basic modal window.</p>
//             </Modal>
//           </main>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// }
// export default App;

//$$$$$$$$$$$$$$$$$$$$$$$$$$$     2    fdfffffdssfffdddddddfffff$$$$$$$$$$$sd$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// import UserCard from "./components/UserCard";
// import UserInfoPanel from "./components/UserInfoPanel";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Modal from "./components/Modal";
// import { useState } from "react";
// const users = [
//   { id: 1, name: "Alice", email: "alice@example.com", age: 28 },
//   { id: 2, name: "Bob", email: "bob@example.com", age: 32 },
// ];
// function App() {
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalName, setModalName] = useState("");
//   const openModal = (name) => {
//     setModalName(name);
//     setModalOpen(true);
//   };

//   return (
//     <div>
//       <Navbar />
//       <div style={{ display: "flex" }}>
//         <Sidebar />
//         <main style={{ padding: "1rem", flex: 1 }}>
//           {users.map((u) => (
//             <UserCard key={u.id} user={u} onClick={setSelectedUser} />
//           ))}
//           {selectedUser && (
//             <UserInfoPanel user={selectedUser} onOpenModal={openModal} />
//           )}
//         </main>
//       </div>
//       <Modal
//         isOpen={modalOpen}
//         onClose={() => setModalOpen(false)}
//         name={modalName}
//       />
//     </div>
//   );
// }
// export default App;

// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$      Usestate   $$$$$$$$$$$$$$$$$$$$$$$$$$$

// import CounterComparison from "./components/CounterComparison";
// function App() {
//   return (
//     <div>
//       <CounterComparison />
//     </div>
//   );
// }
// export default App;




// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$      LocalStorage   $$$$$$$$$$$$$$$$$$$$$$$$$$$

// import CounterWithLocalStorage from "./components/CounterWithLocalStorage";
// function App() {
//   return (
//     <div>
//       <CounterWithLocalStorage />
//     </div>
//   );
// }
// export default App;




// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$      StateVsStorageCounter   $$$$$$$$$$$$$$$$$$$$$$$$$$$

import StateVsStorageCounter from "./components/StateVsStorageCounter";
function App() {
return (
<div>
<h2 style={{ textAlign: "center", marginTop: "1rem" }}>
React State vs localStorage Counter
</h2>
<StateVsStorageCounter />
</div>
);
}
export default App;
