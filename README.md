# Almacén — Inventario al barrido

Aplicación para hacer inventario físico "al barrido" desde el celular, con la información guardada en una base de datos compartida por todo el equipo.

> **Estado:** en construcción. Existe un MVP funcional en un solo archivo HTML (sin base de datos). Este repositorio es su versión con API y base de datos.

## ¿Qué es el inventario al barrido?

Una persona dicta el código de un producto y otra lo busca en el Excel:

- Si la ubicación coincide con la del Excel, se marca **OK** y se registra la cantidad.
- Si la ubicación es distinta, se registra la ubicación real. Un producto solo tiene una fila; manda la ubicación por defecto del Excel.
- Si el código no existe en el Excel, se agrega como producto nuevo con su ubicación. No se permite agregar dos veces la misma serie.

## Rondas

- **Ronda 1 (conteo):** se carga el Excel, se busca cada serie, se registra cantidad, ubicación y observación. Se puede editar y borrar. Al final se descarga el mismo Excel con su formato.
- **Ronda 2 (validación):** se carga el Excel de otra persona con sus conteos. Se filtra por ubicación, código o estado (pendientes/validados). Cada producto se revisa y se corrige cantidad o ubicación. Los validados se achican y pasan al final de la lista.

## Ubicaciones

Formato: `almacén-bodega-rack-nivel-posición`, por ejemplo `10-A03-A-1-A`.

| Parte | Ejemplo | Significado |
|---|---|---|
| Almacén | `10` | Base fija, no se escribe al registrar |
| Bodega | `A03` | Zona dentro del almacén |
| Rack / nivel / posición | `A`, `1`, `A` | Sitio dentro de la bodega |

Al registrar se escribe solo lo que sigue a la base, separado por comas o guiones: `A03,A,1,A` → `10-A03-A-1-A`. El guion solo aparece donde se escribió una coma o un guion.

## Excel de entrada

Columnas (se detectan por nombre de cabecera): Item, Número de artículo, Descripción del artículo, Unidad de medida de inventario, Ubicación por defecto, CONTEO, Ubicación Actual, Actualización (fórmula) y, opcionalmente, OBSERVACIÓN.

Una segunda fila de cabecera repetida marca desde dónde empiezan los productos agregados.

## Arquitectura

Monolito modular en un monorepo Nx.

```
almacen/
  apps/
    api/      NestJS + TypeORM + MySQL
    web/      Angular (standalone, signals)
  libs/
    domain/   (planificado) reglas puras en TypeScript: ubicaciones, tipos y constantes compartidas
```

- **API:** un módulo por función. Hoy existe `InventarioModule`, que agrupa `almacenes`, `bodegas` y `ubicaciones`. Más adelante: inventarios, importación, conteos, validaciones y exportación. Capas `controller → service → repository`.
- **Validación y errores:** DTOs con `class-validator` y un `ValidationPipe` global; un filtro global traduce los errores de MySQL a respuestas HTTP claras (`409` duplicado, `400` referencia inexistente).
- **Documentación de la API:** Swagger en `http://localhost:3000/docs`.
- **Dominio (planificado):** las reglas de negocio, como el armado de ubicaciones, vivirán en `libs/domain` y se usarán en la API y en Angular. Solo tipos, constantes y reglas puras: nada de entidades de TypeORM ni de Nest.
- **DDD ligero:** módulos como contextos delimitados y un value object para la ubicación. No se usa DDD completo.

## Base de datos

- **Motor:** MySQL 8.4, `utf8mb4`. En desarrollo corre en Docker (`docker-compose.yml`, puerto `3307`).
- **Collations:** texto humano con la collation por defecto de MySQL 8 (`utf8mb4_0900_ai_ci`: ignora mayúsculas y tildes); códigos y ubicaciones con `utf8mb4_bin` (distingue mayúsculas).
- **Estructura:** hoy se genera con `synchronize: true` (solo para desarrollo). **Planificado:** pasar a migraciones de TypeORM con `synchronize: false` antes de usar datos reales.

## Modelo de datos

Primera etapa (catálogo físico), todas con `activo`:

- `inv_almacenes`
- `inv_bodegas` (pertenece a un almacén)
- `inv_ubicaciones` (pertenece a una bodega: rack, nivel, posición)

Etapas siguientes: usuarios, inventarios, productos importados del Excel y conteos (con historial de validación).

Reglas de diseño:

- IDs **UUID** (`varchar(36)`); las claves foráneas usan el mismo tipo.
- Toda tabla hereda de `EntidadBase` (`id`, `createdAt`, `updatedAt`).
- Fechas `DATETIME(6)` (valor por defecto de TypeORM).
- Cantidades `DECIMAL`, códigos como texto.
- Borrado lógico (`activo`) en vez de borrar cuando haya historial.
- Unicidad: bodega única por `(almacén, código)`; ubicación única por `(bodega, rack, nivel, posición)`. Rack, nivel y posición usan `''` en vez de `NULL` para que la unicidad funcione.

## Requisitos

- Node.js 20 o superior
- Docker Desktop (para MySQL en desarrollo)
- En producción: acceso remoto a la base habilitado para tu IP (en Hostinger: "MySQL remoto")

## Puesta en marcha

```bash
npm install
cp .env.example .env     # completar credenciales
docker compose up -d     # levanta MySQL en el puerto 3307
npx nx serve api         # http://localhost:3000/api  (Swagger en /docs)
npx nx serve web         # http://localhost:4200
```

Variables de entorno (`.env`, nunca se sube a git):

```
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
CORS_ORIGIN=
```

Para el MySQL del `docker-compose.yml`: `DB_HOST=localhost`, `DB_PORT=3307`, `DB_NAME=almacen`. `CORS_ORIGIN` es el origen del frontend (en desarrollo, `http://localhost:4200`).

## Migraciones (planificado)

Antes de ejecutar una migración generada, revisarla: `migration:generate` compara toda la base y puede incluir `DROP TABLE` de tablas ajenas al proyecto. Lo ideal es una base exclusiva. Lo que TypeORM no genera (columnas calculadas, `CHECK`, vistas) se agrega a mano con `queryRunner.query`.

## Restricciones de uso

- Se usa desde celulares modestos (4 GB de RAM) y el navegador se cierra al cambiar de app. El trabajo no debe perderse: borrador local y envío a la API.
- Debe funcionar sin conexión y sincronizar al volver (planificado, con identificador `client_id` único por registro para no duplicar).

## Hoja de ruta

1. [x] Workspace Nx con `api` (NestJS) y `web` (Angular)
2. [~] Conexión a MySQL y entidades del catálogo: hecho (almacén, bodega, ubicación; CRUD completo en bodegas y almacenes; falta el de ubicaciones)
3. [ ] Migración inicial y `synchronize: false`
4. [ ] Importación del Excel
5. [ ] Conteos (ronda 1)
6. [ ] Validación (ronda 2)
7. [ ] Exportación del Excel con formato
8. [~] Interfaz en Angular: base lista (HttpClient, modelo y servicio de almacenes); faltan las pantallas
9. [ ] Modo sin conexión y sincronización
10. [ ] Usuarios y roles

## Pendiente de decidir

- Si varias personas pueden contar el mismo producto o se bloquea.
- Cómo se guardan los productos nuevos: en conteos con `item_id` nulo, o como productos agregados.
- Hosting definitivo (¿el plan permite Node.js o se usa un VPS?).
- Versión exacta de la base en producción: verificar con `SELECT VERSION();` (el plan actual asume MySQL 8.4).
