package com.programacion.web.rest;

import com.programacion.web.db.OrdenCompra;
import com.programacion.web.repositorios.OrdenCompraRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.apache.deltaspike.jpa.api.transaction.Transactional;

import java.util.List;

@Path("/ordenes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
public class OrdenCompraRest {

    @Inject
    OrdenCompraRepository ordenCompraRepository;

    @Inject
    private EntityManager entityManager;

    @GET
    public List<OrdenCompra> listar() {
        return ordenCompraRepository.findAll();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Integer id) {
        return ordenCompraRepository.findOptionalBy(id)
                .map(o -> Response.ok(o).build())
                .orElse(Response.status(Response.Status.NOT_FOUND).build());
    }

    @POST
    public Response crear(OrdenCompra orden) {
        EntityTransaction tx = entityManager.getTransaction();
        try {
            if (orden == null) {
                throw new BadRequestException("El cuerpo no puede estar vacio");
            }
            if (orden.getClienteId() == null) {
                throw new BadRequestException("clienteId es obligatorio");
            }
            if (orden.getProductoId() == null) {
                throw new BadRequestException("productoId es obligatorio");
            }
            if (orden.getPrecio() == null || orden.getPrecio() < 0) {
                throw new BadRequestException("precio es obligatorio y debe ser >= 0");
            }
            tx.begin();
            orden.setId(null);
            entityManager.persist(orden);
            tx.commit();
            return Response.status(Response.Status.CREATED)
                    .entity(orden)
                    .build();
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

    @PUT
    @Path("/{id}")
    public Response actualizar(@PathParam("id") Integer id, OrdenCompra orden) {
        if (ordenCompraRepository.findOptionalBy(id).isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        orden.setId(id);
        ordenCompraRepository.save(orden);
        return Response.ok(orden).build();
    }

    @DELETE
    @Path("/{id}")
    public Response eliminar(@PathParam("id") Integer id) {

        EntityTransaction tx = entityManager.getTransaction();
        try {
            tx.begin();
            OrdenCompra orden =
                    entityManager.find(
                            OrdenCompra.class,
                            id
                    );
            if (orden == null) {
                tx.rollback();
                return Response.status(Response.Status.NOT_FOUND)
                        .build();
            }
            entityManager.remove(orden);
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
