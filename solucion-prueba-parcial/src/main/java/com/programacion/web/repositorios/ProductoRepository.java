package com.programacion.web.repositorios;

import com.programacion.web.db.Producto;
import org.apache.deltaspike.data.api.FullEntityRepository;
import org.apache.deltaspike.data.api.Repository;

@Repository
public interface ProductoRepository extends FullEntityRepository<Producto, Integer> {
    void removeBy(Integer id);
}
