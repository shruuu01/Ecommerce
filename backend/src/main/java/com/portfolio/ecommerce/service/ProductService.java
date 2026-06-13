package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.ProductDTO;
import com.portfolio.ecommerce.model.Product;
import java.util.List;

public interface ProductService {
    List<ProductDTO> getAllProducts(String searchKeyword, String category);
    ProductDTO getProductById(Long id);
    ProductDTO createProduct(ProductDTO productDTO);
    ProductDTO updateProduct(Long id, ProductDTO productDTO);
    void deleteProduct(Long id);
    Product getProductEntityById(Long id);
}
