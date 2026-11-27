# Certamen 3 — Backend for Frontend (BFF) SansanSalud

Servicio **Backend for Frontend (BFF)** desarrollado con **NestJS** y **TypeScript** para desacoplar, transformar y reducir los datos provenientes de la API hospitalaria central simulada en **Mockoon**.

## Requisitos Previos

- **Node.js** >= 18 y **npm**
- **Mockoon** (Desktop o `@mockoon/cli`)

## 1. Levantar API Mock en Mockoon (Puerto 3001)

1. Abrir **Mockoon** e importar el archivo de entorno incluido en la raíz del repositorio:
   - `mockoon-sansansalud.json`
2. Iniciar el entorno en el puerto **3001** (prefijo `/api`):
   - `GET http://localhost:3001/api/atenciones`
   - `GET http://localhost:3001/api/atenciones/:id` (`AT-101`, `AT-102`, `AT-103` retornan `200 OK`; cualquier otro ID retorna `404 Not Found`).

## 2. Levantar el BFF en NestJS (Puerto 3000)

```bash
npm install
npm run dev
```

El servicio escuchará en `http://localhost:3000` con **CORS** habilitado.

## 3. Endpoints Expuestos por el BFF

| Método | Ruta | Descripción | Códigos HTTP |
| :--- | :--- | :--- | :--- |
| `GET` | `/atenciones` | Retorna el listado de atenciones transformadas y reducidas. | `200`, `500` |
| `GET` | `/atenciones/:id` | Retorna el detalle simplificado de una atención específica. | `200`, `404`, `500` |

### Reglas de Transformación (`AtencionesMapper`)
- **Reducción de datos sensibles/internos:** Elimina `pacienteRut`, `boxAtencion`, `observacionesInternas`, `sucursal`, `codigoArancelario` y `valorConsulta`.
- **Formateo de nombres:** Convierte nombre y apellido separados a formato `Inicial. Apellido` (ej. `C. Valenzuela`, `R. Munoz`).
- **Normalización:** Convierte `especialidad` a minúsculas (ej. `cardiologia`).
- **Cálculo derivado de copago:**
  - `FONASA`: 20% del valor de la consulta.
  - `ISAPRE`: 30% del valor de la consulta.
  - `PARTICULAR`: 100% del valor de la consulta.
