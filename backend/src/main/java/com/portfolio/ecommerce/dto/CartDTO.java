package com.portfolio.ecommerce.dto;

import java.math.BigDecimal;
import java.util.List;

public class CartDTO {
    private Long id;
    private List<CartItemDTO> cartItems;
    private BigDecimal totalAmount;

    public CartDTO() {}

    public CartDTO(Long id, List<CartItemDTO> cartItems, BigDecimal totalAmount) {
        this.id = id;
        this.cartItems = cartItems;
        this.totalAmount = totalAmount;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public List<CartItemDTO> getCartItems() { return cartItems; }
    public void setCartItems(List<CartItemDTO> cartItems) { this.cartItems = cartItems; }

    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private Long id;
        private List<CartItemDTO> cartItems;
        private BigDecimal totalAmount;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder cartItems(List<CartItemDTO> cartItems) { this.cartItems = cartItems; return this; }
        public Builder totalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; return this; }

        public CartDTO build() {
            return new CartDTO(id, cartItems, totalAmount);
        }
    }
}
