package com.programacion.web;

import com.programacion.web.repositorios.ClienteRepository;
import jakarta.enterprise.inject.spi.CDI;
import jakarta.ws.rs.SeBootstrap;

import java.net.URI;

public class RestPruebaMain {
    public static void main(String[] args) throws Exception {

        SeBootstrap.Configuration config = SeBootstrap.Configuration.builder()
                .host("0.0.0.0")
                .port(9090)
                .protocol("http")
                .build();

        SeBootstrap.start(MyApplication.class, config)
                .thenAccept(instance -> {
                    System.out.println(instance);
                    URI uri = instance.configuration().baseUri();
                    System.out.println("Server started at: " + uri);

                    //forzar la carga de JPA
                    CDI.current().select(ClienteRepository.class).get()
                            .findOptionalBy(1);
                })
                .exceptionally(ex -> {
                    System.err.println("Failed to start server: " + ex.getMessage());
                    return null;
                });

        Thread.currentThread().join();
    }
}
