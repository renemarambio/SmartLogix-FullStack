package com.smartlogix.inventory.dto;

public record ProductoDTO(
        Long id,
        String nombre,
        Double precio,
        Integer stock,
        String estado
) {}