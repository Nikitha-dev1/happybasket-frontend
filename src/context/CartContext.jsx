import {createContext,useState, useEffect} from 'react';
export const CartContext=createContext();
export const CartProvider=({children})=>{
    const email=localStorage.getItem("email");
    const [cartItems,setCartItems]=useState(()=>{
        const savedCart=localStorage.getItem(`cartItems_${email}`);
        return savedCart ? JSON.parse(savedCart):[];
    });

// export const CartContext=createContext();
// export const CartProvider=({children})=>{
    // const [cartItems,setCartItems]=useState(()=>{
    //     const savedCart=localStorage.getItem("cartItems");
    //     return savedCart ? JSON.parse(savedCart):[];
    // });

    useEffect(()=>{
        const email=localStorage.getItem("email");
        if(email){
        localStorage.setItem(
            `cartItems_${email}`,
            JSON.stringify(cartItems)
        );
    }},[cartItems]);

const addToCart=(product)=>{
    setCartItems((prev)=>
    {
        const existingItem=prev.find(
            (item)=>item.id===product.id
        );
        if (existingItem){
            return prev.map((item)=>
            item.id===product.id ?{
                ...item,quantity:item.quantity+1,
            } : item);
        
    }
    return [
        ...prev,
        {
            ...product,quantity:1,
        }
    ];
});
} 

const increaseQuantity=(productId)=>{
    setCartItems((prev)=>
    prev.map((item)=>
    item.id===productId? {
        ...item,
        quantity:item.quantity+1
    }:item ));
}

const decreaseQuantity=(productId)=>{
    setCartItems((prev)=>
    prev.map((item)=>
    item.id=== productId ? {
        ...item,quantity:item.quantity-1,
    }:item).filter((item)=>item.quantity>0));
};

const removeItem=(productId)=>{
    setCartItems((prev)=>
    prev.filter((item)=>item.id !== productId))
};

const clearCart=()=>{
    setCartItems([]);
};

    return (
        <CartContext.Provider
        value={{
            cartItems,
            addToCart,
            increaseQuantity,
            decreaseQuantity,removeItem,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    );
};