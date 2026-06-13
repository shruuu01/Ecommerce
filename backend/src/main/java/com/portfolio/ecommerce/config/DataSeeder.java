package com.portfolio.ecommerce.config;

import com.portfolio.ecommerce.model.*;
import com.portfolio.ecommerce.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedProducts();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            // 1. Seed default Admin user
            User admin = User.builder()
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .firstName("Admin")
                    .lastName("User")
                    .phone("+1-555-0100")
                    .address("Tech HQ, Silicon Valley, CA")
                    .build();
            userRepository.save(admin);

            // 2. Seed default Customer user
            User customer = User.builder()
                    .email("customer@example.com")
                    .password(passwordEncoder.encode("customer123"))
                    .role(Role.CUSTOMER)
                    .firstName("Jane")
                    .lastName("Doe")
                    .phone("+1-555-0200")
                    .address("123 Main Street, Boston, MA")
                    .build();
            User savedCustomer = userRepository.save(customer);

            // Provision a cart for the default customer
            Cart cart = Cart.builder()
                    .user(savedCustomer)
                    .build();
            cartRepository.save(cart);

            System.out.println(">>> Database Seeded with default accounts:");
            System.out.println("    ADMIN  : admin@example.com / admin123");
            System.out.println("    CLIENT : customer@example.com / customer123");
        }
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            Product p1 = Product.builder()
                    .name("iPhone 15 Pro Max")
                    .description("Experience the lightweight titanium design, advanced A17 Pro chip, custom Action button, and the most powerful iPhone camera system ever.")
                    .price(new BigDecimal("1199.99"))
                    .imageUrl("https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(15)
                    .category("Smartphones")
                    .build();

            Product p2 = Product.builder()
                    .name("Samsung Galaxy S24 Ultra")
                    .description("Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, you can unleash whole new levels of creativity, productivity and possibility.")
                    .price(new BigDecimal("1299.99"))
                    .imageUrl("https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(12)
                    .category("Smartphones")
                    .build();

            Product p3 = Product.builder()
                    .name("MacBook Pro 16\" (M3 Max)")
                    .description("The 16-inch MacBook Pro blasts forward with M3 Max, an incredibly advanced chip that brings massive performance for the most demanding workflows.")
                    .price(new BigDecimal("2499.00"))
                    .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(8)
                    .category("Laptops")
                    .build();

            Product p4 = Product.builder()
                    .name("Dell XPS 15 OLED")
                    .description("Immerse yourself in content with a stunning 3.5K OLED InfinityEdge display and high-performance Intel Core i9 processor combined with Nvidia RTX graphics.")
                    .price(new BigDecimal("1899.99"))
                    .imageUrl("https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(6)
                    .category("Laptops")
                    .build();

            Product p5 = Product.builder()
                    .name("Sony WH-1000XM5 Headphones")
                    .description("Our industry-leading noise cancellation gets even better. Sony WH-1000XM5 wireless over-ear headphones deliver premium audio and crystal-clear calls.")
                    .price(new BigDecimal("348.00"))
                    .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(25)
                    .category("Accessories")
                    .build();

            Product p6 = Product.builder()
                    .name("Apple Watch Ultra 2")
                    .description("The most rugged and capable Apple Watch. Designed for outdoor adventures and supercharged workouts with a lightweight titanium case and ultra-long battery.")
                    .price(new BigDecimal("799.00"))
                    .imageUrl("https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(20)
                    .category("Accessories")
                    .build();

            productRepository.saveAll(Arrays.asList(p1, p2, p3, p4, p5, p6));
            System.out.println(">>> Database Seeded with 6 initial catalog products.");
        }
    }
}
