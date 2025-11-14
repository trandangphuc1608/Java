// src/main/java/com/example/demo/service/AddressService.java
package com.example.demo.service;

import com.example.demo.dto.AddressDTO;
import java.util.List;

public interface AddressService {
    List<AddressDTO> getMyAddresses(String username);
    AddressDTO addAddress(String username, AddressDTO dto);
    AddressDTO updateAddress(Long addressId, AddressDTO dto, String username);
    void deleteAddress(Long addressId, String username);
    void setDefaultAddress(Long addressId, String username);
}