package com.portfolio.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;

public class UserProfileDTO {
    private String email;

    @NotBlank(message = "First name is required")
    private String firstName;

    private String lastName;
    private String phone;
    private String address;

    public UserProfileDTO() {}

    public UserProfileDTO(String email, String firstName, String lastName, String phone, String address) {
        this.email = email;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
        this.address = address;
    }

    // Getters and Setters
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String email;
        private String firstName;
        private String lastName;
        private String phone;
        private String address;

        public Builder email(String email) { this.email = email; return this; }
        public Builder firstName(String firstName) { this.firstName = firstName; return this; }
        public Builder lastName(String lastName) { this.lastName = lastName; return this; }
        public Builder phone(String phone) { this.phone = phone; return this; }
        public Builder address(String address) { this.address = address; return this; }

        public UserProfileDTO build() {
            return new UserProfileDTO(email, firstName, lastName, phone, address);
        }
    }
}
