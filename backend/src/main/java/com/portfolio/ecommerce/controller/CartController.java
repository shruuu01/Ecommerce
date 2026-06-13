package com.portfolio.ecommerce.controller;

import com.portfolio.ecommerce.dto.CartDTO;
import com.portfolio.ecommerce.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@PreAuthorize("hasRole('CUSTOMER')")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping
    public ResponseEntity<CartDTO> getCart(Authentication authentication) {
        String email = authentication.getName();
        CartDTO cart = cartService.getCart(email);
        return ResponseEntity.ok(cart);
    }

    @PostMapping("/items")
    public ResponseEntity<CartDTO> addItemToCart(
            Authentication authentication,
            @RequestParam Long productId,
            @RequestParam(defaultValue = "1") Integer quantity) {
        String email = authentication.getName();
        CartDTO cart = cartService.addItemToCart(email, productId, quantity);
        return ResponseEntity.ok(cart);
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartDTO> updateCartItemQuantity(
            Authentication authentication,
            @PathVariable Long itemId,
            @RequestParam Integer quantity) {
        String email = authentication.getName();
        CartDTO cart = cartService.updateCartItemQuantity(email, itemId, quantity);
        return ResponseEntity.ok(cart);
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartDTO> removeItemFromCart(
            Authentication authentication,
            @PathVariable Long itemId) {
        String email = authentication.getName();
        CartDTO cart = cartService.removeItemFromCart(email, itemId);
        return ResponseEntity.ok(cart);
    }
}
