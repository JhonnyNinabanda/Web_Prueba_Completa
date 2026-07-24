CREATE TABLE producto (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0)
);

CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    apellido VARCHAR(80) NOT NULL,
    direccion VARCHAR(200)
);

CREATE TABLE orden_compra (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES cliente(id),
    producto_id INTEGER NOT NULL REFERENCES producto(id),
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0)
);

-- Productos
INSERT INTO producto (id, nombre, precio) VALUES (1, 'Laptop', 1200.00);
INSERT INTO producto (id, nombre, precio) VALUES (2, 'Mouse', 25.50);
INSERT INTO producto (id, nombre, precio) VALUES (3, 'Teclado', 75.00);
INSERT INTO producto (id, nombre, precio) VALUES (4, 'Monitor', 350.00);
INSERT INTO producto (id, nombre, precio) VALUES (5, 'Audifonos', 90.00);

-- Clientes
INSERT INTO cliente (id, nombre, apellido, direccion) VALUES (1, 'Juan', 'Perez', 'Av. Amazonas 123');
INSERT INTO cliente (id, nombre, apellido, direccion) VALUES (2, 'Maria', 'Gomez', 'Calle Colon 456');
INSERT INTO cliente (id, nombre, apellido, direccion) VALUES (3, 'Carlos', 'Lopez', 'Av. Patria 789');
INSERT INTO cliente (id, nombre, apellido, direccion) VALUES (4, 'Ana', 'Martinez', 'Calle 10 de Agosto 321');
INSERT INTO cliente (id, nombre, apellido, direccion) VALUES (5, 'Pedro', 'Ruiz', 'Av. 6 de Diciembre 654');

-- Ordenes (con FKs validas)
INSERT INTO orden_compra (id, cliente_id, producto_id, precio) VALUES (1, 1, 1, 1200.00);
INSERT INTO orden_compra (id, cliente_id, producto_id, precio) VALUES (2, 1, 2, 25.50);
INSERT INTO orden_compra (id, cliente_id, producto_id, precio) VALUES (3, 2, 3, 75.00);
INSERT INTO orden_compra (id, cliente_id, producto_id, precio) VALUES (4, 3, 4, 350.00);
INSERT INTO orden_compra (id, cliente_id, producto_id, precio) VALUES (5, 5, 5, 90.00);

-- Reinicia secuencias para que nuevos inserts no choquen
SELECT setval('producto_id_seq', (SELECT MAX(id) FROM producto));
SELECT setval('cliente_id_seq', (SELECT MAX(id) FROM cliente));
SELECT setval('orden_compra_id_seq', (SELECT MAX(id) FROM orden_compra));
