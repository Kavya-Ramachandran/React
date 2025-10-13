export const addToCartService = (product, setCartItems) => {
    setCartItems((prev) => {
        const existing = prev.find((i) => i.id === product.id)
        if (existing) {
            return prev.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
            );
        }
        return [...prev, { ...product, quantity: 1 }]
    })
}

export const removeFromCartService = (id, setCartItems) => {
    setCartItems((prev) =>
        prev.filter((i) => i.id !== id))
};


export const increaseQuantityService = (id, setCartItems) => {
    setCartItems((prev) =>
        prev.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
}

export const decreaseQuantityService = (id, setCartItems) => {
    setCartItems((prev) =>
        prev.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity - 1 } : i).filter((i) => i.quantity > 0))

}

export const getTotalService = (cartItems) => {
    return cartItems.reduce((total, i) => total + i.price * i.quantity, 0);
}

