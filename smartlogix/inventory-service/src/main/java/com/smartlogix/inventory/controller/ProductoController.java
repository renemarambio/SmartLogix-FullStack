package com.smartlogix.inventory.controller;

import com.smartlogix.inventory.model.Producto;
import com.smartlogix.inventory.service.ProductoService;
import com.smartlogix.inventory.exception.ApiResponse;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/productos")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse> listar() {
        return ResponseEntity.ok(new ApiResponse(200, "Lista de productos", service.listar()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse> crear(@RequestBody Producto producto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse(201, "Producto creado", service.crear(producto)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse(200, "Producto encontrado", service.obtener(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> actualizar(@PathVariable Long id, @RequestBody Producto producto) {
        return ResponseEntity.ok(new ApiResponse(200, "Producto actualizado", service.actualizar(id, producto)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.ok(new ApiResponse(200, "Producto inactivado", null));
    }

    @PutMapping("/{id}/reactivar")
    public ResponseEntity<ApiResponse> reactivar(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse(200, "Producto reactivado", service.reactivar(id)));
    }

    @GetMapping("/{id}/validar/{cantidad}")
    public ResponseEntity<ApiResponse> validar(@PathVariable Long id, @PathVariable Integer cantidad) {
        return ResponseEntity.ok(new ApiResponse(200, "Producto válido", service.validarProducto(id, cantidad)));
    }
}