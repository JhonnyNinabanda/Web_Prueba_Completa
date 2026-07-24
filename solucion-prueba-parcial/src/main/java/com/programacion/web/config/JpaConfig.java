package com.programacion.web.config;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.inject.Disposes;
import jakarta.enterprise.inject.Produces;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import org.apache.deltaspike.jpa.api.entitymanager.PersistenceUnitName;

@ApplicationScoped
public class JpaConfig {

    @PersistenceUnitName("dbposts")
    @Inject
    private EntityManagerFactory emf;

    @Produces
    public EntityManager entityManager() {
        return emf.createEntityManager();
    }

    void closeEntityManager(@Disposes EntityManager entitymanager) {
        if (entitymanager != null && entitymanager.isOpen()) {
            entitymanager.close();
        }
    }
}
