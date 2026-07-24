package com.programacion.web.rest;

import com.programacion.web.db.Producto;
import com.programacion.web.repositorios.ProductoRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;

@Path("/productos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
public class ProductoRest {

    @Inject
    ProductoRepository productoRepository;

    @Inject
    private EntityManager entityManager;

    @GET
    public List<Producto> listar(
            @QueryParam("nombre") String nombre,
            @QueryParam("minPrecio") Double minPrecio,
            @QueryParam("maxPrecio") Double maxPrecio) {

        return productoRepository.findAll().stream()
                .filter(p -> nombre == null
                        || (p.getNombre() != null
                        && p.getNombre().toLowerCase()
                        .contains(nombre.toLowerCase())))
                .filter(p -> minPrecio == null
                        || p.getPrecio() >= minPrecio)
                .filter(p -> maxPrecio == null
                        || p.getPrecio() <= maxPrecio)
                .toList();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Integer id) {

        return productoRepository.findOptionalBy(id)
                .map(p -> Response.ok(p).build())
                .orElse(
                        Response.status(Response.Status.NOT_FOUND)
                                .build()
                );
    }

    @POST
    @Transactional
    public Response crear(Producto p) {

        p.setId(null);

        productoRepository.save(p);

        return Response.status(Response.Status.CREATED)
                .entity(p)
                .build();
    }

    @PUT
    @Path("/{id}")
    @Transactional
    public Response actualizar(
            @PathParam("id") Integer id,
            Producto p) {

        if (productoRepository.findOptionalBy(id).isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND)
                    .build();
        }

        p.setId(id);

        productoRepository.save(p);

        return Response.ok(p).build();
    }

    @DELETE
    @Path("/{id}")
    public Response eliminar(@PathParam("id") Integer id) {

        EntityTransaction tx = entityManager.getTransaction();

        try {
            tx.begin();
            Producto producto =
                    entityManager.find(Producto.class, id);
            if (producto == null) {
                tx.rollback();
                return Response.status(Response.Status.NOT_FOUND)
                        .build();
            }
            entityManager.remove(producto);
            tx.commit();

            return Response.noContent().build();

        } catch (Exception e) {

            if (tx.isActive()) {
                tx.rollback();
            }
            e.printStackTrace();

            return Response.serverError()
                    .entity(e.getMessage())
                    .build();
        }
    }
}