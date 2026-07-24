package com.programacion.web.rest;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.client.Client;
import jakarta.ws.rs.client.ClientBuilder;
import jakarta.ws.rs.core.GenericType;
import jakarta.ws.rs.core.MediaType;
import lombok.Data;

import java.util.List;

@Path("/externo")
@ApplicationScoped
public class ExternoRest {

    @Data
    public static class PostDto {
        private Integer userId;
        private Integer id;
        private String title;
        private String body;
    }

    @GET
    @Path("/posts")
    @Produces(MediaType.APPLICATION_JSON)
    public List<PostDto> getPosts() {
        try (Client client = ClientBuilder.newClient()) {
            return client
                    .target("https://jsonplaceholder.typicode.com")
                    .path("posts")
                    .request(MediaType.APPLICATION_JSON)
                    .get(new GenericType<List<PostDto>>() {});
        }
    }
}
