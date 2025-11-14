// src/main/java/com/example/demo/service/impl/AddressServiceImpl.java
package com.example.demo.service.impl;

import com.example.demo.dto.AddressDTO;
import com.example.demo.entity.Address;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.AddressRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.AddressService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressServiceImpl(AddressRepository addressRepository, UserRepository userRepository) {
        this.addressRepository = addressRepository;
        this.userRepository = userRepository;
    }

    private User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
    }
    
    // --- Helper (Mapper) ---
    private AddressDTO toDTO(Address entity) {
        AddressDTO dto = new AddressDTO();
        dto.setId(entity.getId());
        dto.setAddressName(entity.getAddressName());
        dto.setFullAddress(entity.getFullAddress());
        dto.setDefault(entity.getIsDefault());
        return dto;
    }
    
    private Address toEntity(AddressDTO dto, User user) {
        Address entity = new Address();
        entity.setAddressName(dto.getAddressName());
        entity.setFullAddress(dto.getFullAddress());
        entity.setDefault(dto.getIsDefault());
        entity.setUser(user);
        return entity;
    }
    // --- Kết thúc Helper ---

    @Override
    @Transactional(readOnly = true)
    public List<AddressDTO> getMyAddresses(String username) {
        User user = getUserByUsername(username);
        return addressRepository.findByUserId(user.getId()).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public AddressDTO addAddress(String username, AddressDTO dto) {
        User user = getUserByUsername(username);
        Address newAddress = toEntity(dto, user);
        
        if (newAddress.getIsDefault()) {
            // Nếu địa chỉ mới là mặc định, xóa mặc định cũ
            addressRepository.clearAllDefaultsForUser(user.getId());
        }
        
        Address saved = addressRepository.save(newAddress);
        return toDTO(saved);
    }

    @Override
    public AddressDTO updateAddress(Long addressId, AddressDTO dto, String username) {
        User user = getUserByUsername(username);
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "id", addressId));

        // Kiểm tra đúng chủ sở hữu
        if (!address.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You do not own this address.");
        }

        address.setAddressName(dto.getAddressName());
        address.setFullAddress(dto.getFullAddress());
        
        if (dto.getIsDefault() && !address.getIsDefault()) {
            // Nếu set địa chỉ này làm mặc định
            addressRepository.clearAllDefaultsForUser(user.getId());
            address.setDefault(true);
        } else {
             address.setDefault(dto.getIsDefault());
        }

        Address updated = addressRepository.save(address);
        return toDTO(updated);
    }

    @Override
    public void deleteAddress(Long addressId, String username) {
        User user = getUserByUsername(username);
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "id", addressId));

        if (!address.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You do not own this address.");
        }
        
        addressRepository.delete(address);
    }

    @Override
    public void setDefaultAddress(Long addressId, String username) {
        User user = getUserByUsername(username);
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "id", addressId));
        
        if (!address.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You do not own this address.");
        }

        // Xóa tất cả mặc định cũ
        addressRepository.clearAllDefaultsForUser(user.getId());
        
        // Đặt mặc định mới
        address.setDefault(true);
        addressRepository.save(address);
    }
}