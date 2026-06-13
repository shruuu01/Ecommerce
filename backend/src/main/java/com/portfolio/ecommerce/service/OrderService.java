package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.OrderDTO;
import com.portfolio.ecommerce.dto.OrderRequest;
import java.util.List;

public interface OrderService {
    OrderDTO placeOrder(String userEmail, OrderRequest orderRequest);
    List<OrderDTO> getOrderHistory(String userEmail);
    List<OrderDTO> getAllOrders();
    OrderDTO updateOrderStatus(Long orderId, String status);
}
