# Prueba Técnica

En el siguiente documento se menciona la manera de ejecutar el
programa. Asi como los requerimientos necesarios para el correcto funcionamiento.

---
### Autor: Luis Barra Barra

---

## Requerimientos
#### - PostGresSQL
#### - Node V20+
#### - Docker

----
## Levantar el backend

```bash
# Ejecutar el siguiente comando:
docker compose up --build

Si tu versión de Docker utiliza el comando antiguo:
docker-compose up --build

# Expone la API en la URL: http://localhost:3000

La base de datos se configura automáticamente mediante Docker con los siguientes valores:

Host: postgres
Puerto: 5432
Usuario: postgres
Contraseña: postgres
Base de datos: productsdb
```
--- 

## Levantar el frontend
```bash
Ejecutar los siguientes comandos:

npm install
npm run dev 
```