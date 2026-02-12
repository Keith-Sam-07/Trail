import { Product } from '../types';

interface CartItem {
    product: Product;
    quantity: number;
}

class CartService {
    private cart: CartItem[] = [];

    addToCart(product: Product, quantity: number = 1): void {
        const existingItem = this.cart.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ product, quantity });
        }
    }

    removeFromCart(productId: string): void {
        this.cart = this.cart.filter(item => item.product.id !== productId);
    }

    updateQuantity(productId: string, quantity: number): void {
        const existingItem = this.cart.find(item => item.product.id === productId);
        if (existingItem) {
            existingItem.quantity = quantity;
        }
    }

    getCartItems(): CartItem[] {
        return this.cart;
    }

    getTotalAmount(): number {
        return this.cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }

    clearCart(): void {
        this.cart = [];
    }
}

const cartService = new CartService();
export default cartService;