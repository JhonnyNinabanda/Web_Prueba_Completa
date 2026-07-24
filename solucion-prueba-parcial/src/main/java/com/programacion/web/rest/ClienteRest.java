package com.programacion.web.rest;

import com.programacion.web.db.Cliente;
import com.programacion.web.repositorios.ClienteRepository;
import com.programacion.web.repositorios.OrdenCompraRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;

@Path("/clientes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@ApplicationScoped
public class  ClienteRest {

    @Inject ClienteRepository clienteRepository;
    @Inject
    private EntityManager entityManager;
    @Inject OrdenCompraRepository ordenCompraRepository;

    @GET
    public List<Cliente> listar() {
        return clienteRepository.findAll();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Integer id) {
        return clienteRepository.findOptionalBy(id)
                .map(c -> Response.ok(c).build())
                .orElse(Response.status(Response.Status.NOT_FOUND).build());
    }

    @POST
    public Response crear(Cliente c) {
        c.setId(null);
        clienteRepository.save(c);
        return Response.status(Response.Status.CREATED).entity(c).build();
    }

    @PUT
    @Path("/{id}")
    public Response actualizar(@PathParam("id") Integer id, Cliente c) {
        if (clienteRepository.findOptionalBy(id).isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        c.setId(id);
        clienteRepository.save(c);
        return Response.ok(c).build();
    }

    @DELETE
    @Path("/{id}")
    public Response eliminar(@PathParam("id") Integer id) {
        EntityTransaction tx = entityManager.getTransaction();
        try {
            tx.begin();
            Cliente cliente =
                    entityManager.find(Cliente.class, id);
            if (cliente == null) {
                tx.rollback();
                return Response.status(Response.Status.NOT_FOUND)
                        .build();
            }
            entityManager.remove(cliente);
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

    @GET
    @Path("/{id}/ordenes")
    public Response ordenesPorCliente(@PathParam("id") Integer id) {
        if (clienteRepository.findOptionalBy(id).isEmpty()) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(ordenCompraRepository.findByClienteId(id)).build();
    }
}
