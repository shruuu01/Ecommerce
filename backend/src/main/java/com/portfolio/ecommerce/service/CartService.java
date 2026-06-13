package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.CartDTO;
import com.portfolio.ecommerce.model.Cart;

public interface CartService {
    CartDTO getCart(String userEmail);
    CartDTO addItemToCart(String userEmail, Long productId, Integer quantity);
    CartDTO updateCartItemQuantity(String userEmail, Long itemId, Integer quantity);
    CartDTO removeItemFromCart(String userEmail, Long itemId);
    void clearCart(Cart cart);
}
