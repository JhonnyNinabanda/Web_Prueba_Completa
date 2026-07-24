CREATE TABLE producto (
    id      SERIAL PRIMARY KEY,
    nombre  VARCHAR(100) NOT NULL,
    precio  NUMERIC(10,2) NOT NULL CHECK (precio >= 0)
);

CREATE TABLE cliente (
    id        SERIAL PRIMARY KEY,
    nombre    VARCHAR(80)  NOT NULL,
    apellido  VARCHAR(80)  NOT NULL,
    direccion VARCHAR(200)
);

CREATE TABLE orden_compra (
    id          SERIAL PRIMARY KEY,
    cliente_id  INTEGER NOT NULL REFERENCES cliente(id),
    producto_id INTEGER NOT NULL REFERENCES producto(id),
    precio      NUMERIC(10,2) NOT NULL CHECK (precio >= 0)
);

CREATE INDEX idx_orden_cliente  ON orden_compra(cliente_id);
CREATE INDEX idx_orden_producto ON orden_compra(producto_id);
