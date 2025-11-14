// src/main/java/com/example/demo/dto/AddressDTO.java
package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class AddressDTO {

    private Long id;
    
    @NotBlank(message = "Tên địa chỉ không được trống")
    private String addressName;
    
    @NotBlank(message = "Địa chỉ không được trống")
    private String fullAddress;
    
    @NotNull
    private boolean isDefault;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getAddressName() { return addressName; }
    public void setAddressName(String addressName) { this.addressName = addressName; }
    public String getFullAddress() { return fullAddress; }
    public void setFullAddress(String fullAddress) { this.fullAddress = fullAddress; }
    public boolean getIsDefault() { return isDefault; }
    public void setDefault(boolean isDefault) { this.isDefault = isDefault; }
}