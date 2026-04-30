package com.smartlogix.inventory.service;

import com.smartlogix.inventory.model.Producto;
import com.smartlogix.inventory.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    public List<Producto> listar() {
        return repository.findAll();
    }

    public Producto crear(Producto producto) {

        if (producto.getNombre() == null || producto.getNombre().isBlank()) {
            throw new RuntimeException("Nombre obligatorio");
        }

        if (producto.getPrecio() == null || producto.getPrecio() <= 0) {
            throw new RuntimeException("Precio inválido");
        }

        if (producto.getStock() == null || producto.getStock() < 0) {
            throw new RuntimeException("Stock inválido");
        }

        producto.setEstado("ACTIVO");
        return repository.save(producto);
    }

    public Producto obtener(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public Producto actualizar(Long id, Producto datos) {

        Producto producto = obtener(id);

        if (datos.getNombre() != null && !datos.getNombre().isBlank()) {
            producto.setNombre(datos.getNombre());
        }

        if (datos.getPrecio() != null && datos.getPrecio() > 0) {
            producto.setPrecio(datos.getPrecio());
        }

        if (datos.getStock() != null && datos.getStock() >= 0) {
            producto.setStock(datos.getStock());
        }

        return repository.save(producto);
    }

    public void eliminar(Long id) {
        Producto producto = obtener(id);
        producto.setEstado("INACTIVO");
        repository.save(producto);
    }

    public Producto reactivar(Long id) {
        Producto producto = obtener(id);
        producto.setEstado("ACTIVO");
        return repository.save(producto);
    }

    public Producto validarProducto(Long id, Integer cantidad) {

        Producto producto = obtener(id);

        if (!"ACTIVO".equals(producto.getEstado())) {
            throw new RuntimeException("Producto inactivo");
        }

        if (cantidad == null || cantidad <= 0) {
            throw new RuntimeException("Cantidad inválida");
        }

        if (producto.getStock() < cantidad) {
            throw new RuntimeException("Stock insuficiente");
        }

        return producto;
    }

    // 🔥 FIX: sin usuarioClient ni token
    public void descontarStock(Long productoId, Integer cantidad, String usuarioId) {

        Producto producto = validarProducto(productoId, cantidad);

        producto.setStock(producto.getStock() - cantidad);
        repository.save(producto);
    }
}