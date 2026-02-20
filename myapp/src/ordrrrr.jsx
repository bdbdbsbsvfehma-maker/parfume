// import React, { useEffect, useState } from "react";
// import scss from "./Order.module.scss";
// import { useProduct } from "../../context/MainContext";

// const Order = () => {
//   const { readOrder, deleteOrder, order } = useProduct();
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     readOrder();
//   }, []);
//   return (
//     <div>
//       <div id={scss.order}>
//         <div className="container">
//           <div className={scss.order}>
//             <div className={scss.order_text}>
//               <div className={scss.text}>
//                 <h1>PRODUCT</h1>
//                 <h1>QUANTITY</h1>
//                 <h1>PRICE</h1>
//               </div>

//               {order.map((item, idx) => (
//                 <div className={scss.img} key={idx}>
//                   <div className={scss.img1}>
//                     <img src={item.img} alt="" />
//                     <h3>{item.name}</h3>
//                   </div>
//                   <div className={scss.btn2}>
//                     <button
//                       onClick={() => setCount(count > 0 ? count - 1 : count)}
//                     >
//                       -
//                     </button>
//                     <h3>{count}</h3>
//                     <button onClick={() => setCount(count + 1)}>+</button>
//                   </div>
//                   <h3>{count * 3200}$.</h3>
//                   <div className={scss.btn}>
//                     <button onClick={() => deleteOrder(item._id)}>
//                       delete order
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className={scss.btn3}>
//               <button>CONTINUE SHOPING</button>
//               <button>PROCEED TO CHECKOUT</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Order;
