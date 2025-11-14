// src/main/java/com/example/demo/controller/AddressController.java
package com.example.demo.controller;

import com.example.demo.dto.AddressDTO;
import com.example.demo.service.AddressService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {

    private final AddressService addressService;

    public AddressController(AddressService addressService) {
        this.addressService = addressService;
    }

    @GetMapping("/me")
    public ResponseEntity<List<AddressDTO>> getMyAddresses(Authentication auth) {
        return ResponseEntity.ok(addressService.getMyAddresses(auth.getName()));
    }

    @PostMapping
    public ResponseEntity<AddressDTO> addAddress(@Valid @RequestBody AddressDTO dto, Authentication auth) {
        AddressDTO newAddress = addressService.addAddress(auth.getName(), dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(newAddress);
    }

    @PutMapping("/{addressId}")
    public ResponseEntity<AddressDTO> updateAddress(@PathVariable Long addressId, @Valid @RequestBody AddressDTO dto, Authentication auth) {
        AddressDTO updatedAddress = addressService.updateAddress(addressId, dto, auth.getName());
        return ResponseEntity.ok(updatedAddress);
    }

    @DeleteMapping("/{addressId}")
    public ResponseEntity<Void> deleteAddress(@PathVariable Long addressId, Authentication auth) {
        addressService.deleteAddress(addressId, auth.getName());
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{addressId}/default")
    public ResponseEntity<Void> setDefaultAddress(@PathVariable Long addressId, Authentication auth) {
        addressService.setDefaultAddress(addressId, auth.getName());
        return ResponseEntity.ok().build();
    }
}