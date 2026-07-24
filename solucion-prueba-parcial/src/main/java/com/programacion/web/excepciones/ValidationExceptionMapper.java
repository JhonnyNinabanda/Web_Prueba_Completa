package com.programacion.web.excepciones;

import jakarta.persistence.PersistenceException;
import jakarta.ws.rs.BadRequestException;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Provider
public class ValidationExceptionMapper implements ExceptionMapper<Throwable> {

    @Override
    public Response toResponse(Throwable ex) {
        if (ex instanceof BadRequestException || ex instanceof IllegalArgumentException) {
            return json(400, "bad_request", ex.getMessage());
        }
        if (ex instanceof PersistenceException) {
            String msg = "Conflicto de integridad";
            Throwable cause = ex.getCause();
            while (cause != null) {
                String m = cause.getMessage();
                if (m != null && (m.contains("foreign key") || m.contains("violates foreign key"))) {
                    msg = "Violacion de clave foranea: clienteId o productoId no existen";
                    break;
                }
                cause = cause.getCause();
            }
            return json(409, "conflict", msg);
        }
        ex.printStackTrace();

        return json(500, "internal_error", ex.getMessage());
    }

    private Response json(int status, String error, String message) {
        String safe = message == null ? "" : message.replace("\"", "'").replace("\n", " ");

        String body = """
                {
                    "error": "%s",
                    "message": "%s",
                    "status": %d
                }
                """.formatted(error, safe, status);
        return Response.status(status)
                .type(MediaType.APPLICATION_JSON)
                .entity(body)
                .build();
    }
}
