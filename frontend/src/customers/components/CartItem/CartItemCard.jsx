// import { Button, Chip, Divider, IconButton } from "@mui/material";
// import React from "react";
// import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
// import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   addItemToCart,
//   removeCartItem,
//   updateCartItem,
// } from "../../../State/Customers/Cart/cart.action";

// const CartItemCard = ({ item }) => {
//   const dispatch = useDispatch();
//   const jwt=localStorage.getItem("jwt");
//   const {auth}=useSelector(store=>store)
//   const handleUpdateCartItem = (value) => {
//     if(value===-1 && item.quantity==1){
//       handleRemoveCartItem()
//     }
//     const data={ cartItemId: item._id, quantity: item.quantity + value }
//     dispatch(
//       updateCartItem({data,jwt:auth.jwt || jwt})
//     );
//   };
//   const handleRemoveCartItem=()=>{
//     dispatch(removeCartItem({cartItemId:item._id,jwt:auth.jwt || jwt}))
    
//   }
//   return (
//     <div className="px-5">
//       <div className="lg:flex items-center lg:space-x-5">
//         <div>
//           <img
//             className="w-[5rem] h-[5rem] object-cover"
//             src={item.food.images[0]}
//             alt=""
//           />
//         </div>

//         <div className="flex items-center justify-between lg:w-[70%]">
//           <div className="space-y-1 lg:space-y-3 w-full ">
//             <p className="">{item.food.name}</p>
//             {
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center space-x-1">
//                   <IconButton
//                     onClick={() => handleUpdateCartItem(-1)}
//                     color="primary"
//                   >
//                     <RemoveCircleOutlineIcon />
//                   </IconButton>
//                   <div className="w-5 h-5 text-xs flex items-center justify-center ">
//                     {item.quantity}
//                   </div>

//                   <IconButton
//                     onClick={() => handleUpdateCartItem(1)}
//                     color="primary"
//                   >
//                     <AddCircleOutlineIcon />
//                   </IconButton>
//                 </div>
//               </div>
//             }
//           </div>

//           <p>₹{item.totalPrice}</p>
//         </div>
//       </div>
//       <div className="pt-3 space-x-2">
//         {item.ingredients.map((item)=><Chip label={item}/> )}
//       </div>
      
//   </div>
//   );
// };

// export default CartItemCard;

// src/components/CartItem/CartItemCard.jsx
import React from "react";
import PropTypes from "prop-types";
import { Button, Chip, Divider, IconButton } from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { useDispatch, useSelector } from "react-redux";
import {
  addItemToCart,
  removeCartItem,
  updateCartItem,
} from "../../../State/Customers/Cart/cart.action";

/**
 * Defensive, crash-free CartItemCard
 * - Uses optional chaining
 * - Provides fallbacks for missing images / fields
 * - Avoids dispatching an update when we already removed the item
 */

const placeholderImage = "/images/placeholder.png";

const CartItemCard = ({ item }) => {
  const dispatch = useDispatch();
  const store = useSelector((s) => s);
  const jwtFromStore = store?.auth?.jwt;
  const jwtLocal = localStorage.getItem("jwt");
  const jwt = jwtFromStore || jwtLocal;

  // defensive reads
  const product = item?.food ?? item?.product ?? {};
  const imageUrl = product?.images?.[0] ?? placeholderImage;
  const name = product?.name ?? product?.title ?? "Untitled product";
  const quantity = typeof item?.quantity === "number" ? item.quantity : 1;
  const totalPrice = item?.totalPrice ?? item?.price ?? 0;
  const ingredients = Array.isArray(item?.ingredients) ? item.ingredients : [];

  const handleUpdateCartItem = (value) => {
    // if decrementing and this is the last item -> remove instead of update
    if (value === -1 && quantity === 1) {
      handleRemoveCartItem();
      return; // important: stop here so we don't dispatch update as well
    }

    const data = { cartItemId: item?._id ?? item?.id, quantity: quantity + value };
    dispatch(updateCartItem({ data, jwt }));
  };

  const handleRemoveCartItem = () => {
    const cartItemId = item?._id ?? item?.id;
    if (!cartItemId) return;
    dispatch(removeCartItem({ cartItemId, jwt }));
  };

  return (
    <div className="px-5 py-3">
      <div className="lg:flex items-center lg:space-x-5">
        <div>
          <img
            className="w-[5rem] h-[5rem] object-cover rounded"
            src={imageUrl}
            alt={name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = placeholderImage;
            }}
          />
        </div>

        <div className="flex items-center justify-between lg:w-[70%]">
          <div className="space-y-1 lg:space-y-3 w-full ">
            <p className="font-medium">{name}</p>
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-1">
                <IconButton
                  aria-label="decrease quantity"
                  onClick={() => handleUpdateCartItem(-1)}
                  color="primary"
                  size="small"
                >
                  <RemoveCircleOutlineIcon fontSize="small" />
                </IconButton>

                <div className="w-6 h-6 text-xs flex items-center justify-center border rounded">
                  {quantity}
                </div>

                <IconButton
                  aria-label="increase quantity"
                  onClick={() => handleUpdateCartItem(1)}
                  color="primary"
                  size="small"
                >
                  <AddCircleOutlineIcon fontSize="small" />
                </IconButton>
              </div>

              <div className="text-right">
                <p className="font-semibold">₹{totalPrice}</p>
                <Button
                  size="small"
                  onClick={handleRemoveCartItem}
                  sx={{ textTransform: "none", mt: 0.5 }}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {ingredients.length > 0 && (
        <>
          <div className="pt-3 space-x-2 flex flex-wrap gap-2">
            {ingredients.map((ing, idx) => (
              <Chip key={`${ing}-${idx}`} label={ing} size="small" />
            ))}
          </div>
        </>
      )}

      <Divider sx={{ mt: 3 }} />
    </div>
  );
};

CartItemCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string,
    id: PropTypes.string,
    quantity: PropTypes.number,
    totalPrice: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    ingredients: PropTypes.arrayOf(PropTypes.string),
    food: PropTypes.object,
    product: PropTypes.object,
  }).isRequired,
};

export default CartItemCard;
