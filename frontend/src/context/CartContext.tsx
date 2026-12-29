import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface CartProduct {
  productId: number;
  name: string;
  price: number;
  imgName: string;
  discount?: number;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  couponApplied: boolean;
  addItem: (product: CartProduct, quantity: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  subtotal: number;
  discount: number;
  shipping: number;
  grandTotal: number;
}

const CartContext = createContext<CartContextType | null>(null);
const CART_STORAGE_KEY = 'octocat-cart';

function getEffectivePrice(product: CartProduct) {
  return product.discount ? product.price * (1 - product.discount) : product.price;
}

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) {
      return [];
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.productId === 'number' &&
        typeof item?.name === 'string' &&
        typeof item?.price === 'number' &&
        typeof item?.imgName === 'string' &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: CartProduct, quantity: number) => {
    if (quantity < 1) {
      return;
    }
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.productId);
      if (existing) {
        return current.map((item) =>
          item.productId === product.productId
            ? { ...item, ...product, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...current, { ...product, quantity }];
    });
  };

  const setQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.productId !== productId));
      return;
    }
    setItems((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    );
  };

  const removeItem = (productId: number) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  };

  const applyCoupon = (code: string) => {
    const applied = code.trim().toUpperCase() === 'SAVE5';
    setCouponApplied(applied);
    return applied;
  };

  const subtotal = items.reduce(
    (total, item) => total + getEffectivePrice(item) * item.quantity,
    0,
  );
  const discount = couponApplied ? subtotal * 0.05 : 0;
  const shipping = items.length > 0 ? 10 : 0;
  const grandTotal = subtotal - discount + shipping;

  return (
    <CartContext.Provider
      value={{
        items,
        couponApplied,
        addItem,
        setQuantity,
        removeItem,
        clearCart: () => setItems([]),
        applyCoupon,
        subtotal,
        discount,
        shipping,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
