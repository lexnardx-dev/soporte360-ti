# API de Soporte360 TI

## Vision general

Este documento define la documentacion inicial de API para Soporte360 TI. Su objetivo es establecer convenciones, rutas previstas, formatos de respuesta, errores, autenticacion, roles, eventos WebSocket y eventos RabbitMQ.

La API esta pensada para evolucionar junto con los servicios del monorepo. Las rutas descritas funcionan como contrato base para implementar el API Gateway, los servicios internos y la integracion con el frontend.

## Convenciones generales

- Formato de intercambio: JSON.
- Codificacion esperada: UTF-8.
- Version base de API: `v1`.
- Prefijo recomendado: `/api/v1`.
- Fechas en formato ISO 8601.
- IDs en formato string UUID o cuid, segun implementacion final.
- Nombres de campos en `camelCase`.
- Endpoints REST con recursos en plural.
- Autenticacion mediante JWT en endpoints privados.
- Errores con formato estandar.
- Paginacion en listados.
- Filtros por query params.
- Ordenamiento por query params.

## Base URLs locales

| Servicio | URL local | Uso |
| --- | --- | --- |
| API Gateway | http://localhost:3000/api/v1 | Entrada HTTP principal |
| Tickets Service | http://localhost:3001 | Servicio interno de tickets |
| Realtime Service | ws://localhost:3002 | WebSocket Gateway |
| Billing Service | http://localhost:8000/api/v1 | Servicio Laravel de billing |
| RabbitMQ Management | http://localhost:15673 | Panel de administracion RabbitMQ |

## Autenticacion JWT

Los endpoints privados deben recibir un token JWT en el header `Authorization`.

```txt
Authorization: Bearer <accessToken>
```

### Payload JWT previsto

```json
{
  "sub": "usr_001",
  "email": "admin@soporte360.test",
  "role": "admin",
  "organizationId": "org_001",
  "iat": 1760000000,
  "exp": 1760003600
}
```

### Tokens previstos

- `accessToken`: token corto para consumir endpoints protegidos.
- `refreshToken`: token de renovacion para obtener un nuevo access token.

## Roles

| Rol | Descripcion | Permisos previstos |
| --- | --- | --- |
| admin | Administrador global u organizacional | Gestion completa de usuarios, tickets, tecnicos, SLA y billing |
| manager | Supervisor de soporte | Gestion y supervision de tickets, tecnicos y SLA |
| technician | Tecnico de soporte | Atencion de tickets asignados y actualizacion de estados |
| client | Usuario cliente | Creacion y consulta de sus propios tickets |

## Formato estandar de respuesta

### Respuesta exitosa simple

```json
{
  "success": true,
  "message": "Operacion completada correctamente",
  "data": {
    "id": "ticket_001"
  },
  "meta": null
}
```

### Respuesta exitosa con lista paginada

```json
{
  "success": true,
  "message": "Listado obtenido correctamente",
  "data": [
    {
      "id": "ticket_001",
      "title": "No tengo acceso al sistema",
      "status": "open",
      "priority": "high"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 35,
    "totalPages": 4
  }
}
```

## Formato estandar de error

```json
{
  "success": false,
  "message": "Error de validacion",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "email",
        "message": "El email es requerido"
      }
    ]
  },
  "meta": {
    "requestId": "req_001",
    "timestamp": "2026-07-17T20:30:00.000Z"
  }
}
```

### Codigos de error previstos

| Codigo | HTTP | Uso |
| --- | --- | --- |
| VALIDATION_ERROR | 400 | Datos invalidos |
| UNAUTHORIZED | 401 | Token ausente o invalido |
| FORBIDDEN | 403 | Rol sin permisos |
| NOT_FOUND | 404 | Recurso no encontrado |
| CONFLICT | 409 | Conflicto de estado o duplicado |
| RATE_LIMITED | 429 | Limite de requests excedido |
| INTERNAL_ERROR | 500 | Error interno |
| SERVICE_UNAVAILABLE | 503 | Servicio interno no disponible |

## Endpoints de Auth

### POST /auth/register

Registra un usuario cliente o miembro de una organizacion.

Request:

```json
{
  "name": "Piero Ramos",
  "email": "piero@soporte360.test",
  "password": "Password123",
  "organizationName": "Soporte360 Demo"
}
```

Response:

```json
{
  "success": true,
  "message": "Usuario registrado correctamente",
  "data": {
    "user": {
      "id": "usr_001",
      "name": "Piero Ramos",
      "email": "piero@soporte360.test",
      "role": "client"
    },
    "accessToken": "jwt.access.token",
    "refreshToken": "jwt.refresh.token"
  },
  "meta": null
}
```

### POST /auth/login

Inicia sesion y retorna tokens.

Request:

```json
{
  "email": "admin@soporte360.test",
  "password": "Password123"
}
```

Response:

```json
{
  "success": true,
  "message": "Sesion iniciada correctamente",
  "data": {
    "user": {
      "id": "usr_admin_001",
      "name": "Admin Demo",
      "email": "admin@soporte360.test",
      "role": "admin"
    },
    "accessToken": "jwt.access.token",
    "refreshToken": "jwt.refresh.token"
  },
  "meta": null
}
```

### POST /auth/refresh

Renueva el access token.

Request:

```json
{
  "refreshToken": "jwt.refresh.token"
}
```

Response:

```json
{
  "success": true,
  "message": "Token renovado correctamente",
  "data": {
    "accessToken": "jwt.new.access.token"
  },
  "meta": null
}
```

### POST /auth/logout

Cierra sesion del usuario actual.

Headers:

```txt
Authorization: Bearer <accessToken>
```

Response:

```json
{
  "success": true,
  "message": "Sesion cerrada correctamente",
  "data": null,
  "meta": null
}
```

## Endpoints de Users

### GET /users/me

Obtiene el usuario autenticado.

Response:

```json
{
  "success": true,
  "message": "Usuario obtenido correctamente",
  "data": {
    "id": "usr_001",
    "name": "Piero Ramos",
    "email": "piero@soporte360.test",
    "role": "client",
    "organizationId": "org_001"
  },
  "meta": null
}
```

### GET /users

Lista usuarios de la organizacion.

Query params:

```txt
page=1
limit=10
role=technician
search=piero
```

### POST /users

Crea un usuario interno.

Request:

```json
{
  "name": "Tecnico Demo",
  "email": "tech@soporte360.test",
  "role": "technician",
  "password": "Password123"
}
```

### PATCH /users/{userId}

Actualiza datos de un usuario.

Request:

```json
{
  "name": "Tecnico Senior",
  "role": "technician",
  "isActive": true
}
```

### DELETE /users/{userId}

Desactiva o elimina logicamente un usuario.

## Endpoints de Tickets

### GET /tickets

Lista tickets con filtros.

Query params:

```txt
page=1
limit=10
status=open
priority=high
technicianId=tech_001
slaStatus=at_risk
search=correo
```

Response:

```json
{
  "success": true,
  "message": "Tickets obtenidos correctamente",
  "data": [
    {
      "id": "ticket_001",
      "title": "No puedo acceder al correo",
      "description": "El usuario no puede iniciar sesion en su correo corporativo",
      "status": "open",
      "priority": "high",
      "slaStatus": "at_risk",
      "createdBy": "usr_001",
      "assignedTo": "tech_001",
      "createdAt": "2026-07-17T20:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### POST /tickets

Crea un nuevo ticket.

Request:

```json
{
  "title": "No puedo acceder al correo",
  "description": "El usuario no puede iniciar sesion en su correo corporativo",
  "category": "access",
  "priority": "high",
  "createdBy": "usr_001"
}
```

Response:

```json
{
  "success": true,
  "message": "Ticket creado correctamente",
  "data": {
    "id": "ticket_001",
    "title": "No puedo acceder al correo",
    "status": "open",
    "priority": "high",
    "slaStatus": "on_track"
  },
  "meta": null
}
```

### GET /tickets/{ticketId}

Obtiene el detalle de un ticket.

### PATCH /tickets/{ticketId}

Actualiza datos generales del ticket.

Request:

```json
{
  "title": "No puedo acceder al correo corporativo",
  "description": "El acceso falla desde web y movil",
  "priority": "critical"
}
```

### PATCH /tickets/{ticketId}/status

Cambia el estado del ticket.

Request:

```json
{
  "status": "in_progress",
  "comment": "El tecnico inicio la revision"
}
```

### PATCH /tickets/{ticketId}/assign

Asigna un tecnico.

Request:

```json
{
  "technicianId": "tech_001"
}
```

### POST /tickets/{ticketId}/comments

Agrega un comentario al ticket.

Request:

```json
{
  "message": "Se restablecio la clave temporal del usuario",
  "isInternal": false
}
```

### DELETE /tickets/{ticketId}

Cierra o elimina logicamente un ticket segun reglas de negocio.

## Endpoints de Technicians

### GET /technicians

Lista tecnicos disponibles.

Query params:

```txt
page=1
limit=10
status=available
skill=networking
```

### POST /technicians

Crea perfil tecnico.

Request:

```json
{
  "userId": "usr_tech_001",
  "level": "mid",
  "skills": [
    "networking",
    "hardware",
    "software"
  ],
  "isAvailable": true
}
```

### GET /technicians/{technicianId}

Obtiene detalle de tecnico.

### PATCH /technicians/{technicianId}

Actualiza perfil tecnico.

Request:

```json
{
  "level": "senior",
  "skills": [
    "networking",
    "security"
  ],
  "isAvailable": true
}
```

### GET /technicians/{technicianId}/tickets

Lista tickets asignados al tecnico.

## Endpoints de SLA

### GET /sla/policies

Lista politicas de SLA.

### POST /sla/policies

Crea una politica de SLA.

Request:

```json
{
  "name": "SLA Critico",
  "priority": "critical",
  "responseTimeMinutes": 15,
  "resolutionTimeMinutes": 240,
  "isActive": true
}
```

### GET /sla/policies/{policyId}

Obtiene detalle de una politica SLA.

### PATCH /sla/policies/{policyId}

Actualiza una politica SLA.

Request:

```json
{
  "responseTimeMinutes": 10,
  "resolutionTimeMinutes": 180,
  "isActive": true
}
```

### GET /sla/tickets/{ticketId}

Obtiene estado SLA de un ticket.

Response:

```json
{
  "success": true,
  "message": "SLA obtenido correctamente",
  "data": {
    "ticketId": "ticket_001",
    "slaStatus": "at_risk",
    "responseDeadline": "2026-07-17T20:45:00.000Z",
    "resolutionDeadline": "2026-07-18T00:30:00.000Z"
  },
  "meta": null
}
```

## Endpoints de Notifications

### GET /notifications

Lista notificaciones del usuario autenticado.

Query params:

```txt
page=1
limit=10
read=false
```

### POST /notifications

Crea una notificacion manual o de sistema.

Request:

```json
{
  "userId": "usr_001",
  "type": "ticket_assigned",
  "title": "Ticket asignado",
  "message": "Se asigno el ticket ticket_001 al tecnico tech_001"
}
```

### PATCH /notifications/{notificationId}/read

Marca una notificacion como leida.

Response:

```json
{
  "success": true,
  "message": "Notificacion marcada como leida",
  "data": {
    "id": "notif_001",
    "read": true
  },
  "meta": null
}
```

### PATCH /notifications/read-all

Marca todas las notificaciones como leidas.

## Endpoints de Billing

### GET /billing/plans

Lista planes disponibles.

Response:

```json
{
  "success": true,
  "message": "Planes obtenidos correctamente",
  "data": [
    {
      "id": "plan_pro",
      "name": "Pro",
      "price": 49.9,
      "currency": "USD",
      "maxUsers": 25,
      "maxTicketsPerMonth": 1000
    }
  ],
  "meta": null
}
```

### POST /billing/subscriptions

Crea una suscripcion para una organizacion.

Request:

```json
{
  "organizationId": "org_001",
  "planId": "plan_pro",
  "paymentMethodId": "pm_001"
}
```

### GET /billing/subscriptions/current

Obtiene la suscripcion activa de la organizacion.

### POST /billing/payments

Registra o simula un pago.

Request:

```json
{
  "subscriptionId": "sub_001",
  "amount": 49.9,
  "currency": "USD",
  "status": "paid"
}
```

### GET /billing/invoices

Lista facturas de la organizacion.

## Endpoints de Webhooks

### POST /webhooks/billing/payment-received

Recibe confirmacion de pago desde un proveedor externo o simulador.

Request:

```json
{
  "eventId": "evt_001",
  "type": "payment.received",
  "provider": "simulated",
  "data": {
    "subscriptionId": "sub_001",
    "paymentId": "pay_001",
    "amount": 49.9,
    "currency": "USD",
    "status": "paid"
  }
}
```

Response:

```json
{
  "success": true,
  "message": "Webhook procesado correctamente",
  "data": {
    "eventId": "evt_001",
    "processed": true
  },
  "meta": null
}
```

### POST /webhooks/billing/subscription-cancelled

Recibe cancelacion de suscripcion.

Request:

```json
{
  "eventId": "evt_002",
  "type": "subscription.cancelled",
  "provider": "simulated",
  "data": {
    "subscriptionId": "sub_001",
    "reason": "manual_cancel"
  }
}
```

## Estados y enums previstos

### Ticket status

```txt
open
in_progress
waiting_client
resolved
closed
cancelled
```

### Ticket priority

```txt
low
medium
high
critical
```

### SLA status

```txt
on_track
at_risk
breached
paused
completed
```

### Technician status

```txt
available
busy
offline
inactive
```

### Billing status

```txt
trial
active
past_due
cancelled
expired
```

## Eventos WebSocket previstos

### Conexion

URL local:

```txt
ws://localhost:3002
```

Handshake previsto:

```json
{
  "type": "auth",
  "accessToken": "jwt.access.token"
}
```

### Eventos enviados por el servidor

#### ticket.created

```json
{
  "event": "ticket.created",
  "data": {
    "id": "ticket_001",
    "title": "No puedo acceder al correo",
    "status": "open",
    "priority": "high",
    "organizationId": "org_001"
  }
}
```

#### ticket.updated

```json
{
  "event": "ticket.updated",
  "data": {
    "id": "ticket_001",
    "status": "in_progress",
    "updatedBy": "usr_tech_001"
  }
}
```

#### ticket.assigned

```json
{
  "event": "ticket.assigned",
  "data": {
    "id": "ticket_001",
    "technicianId": "tech_001",
    "assignedBy": "usr_manager_001"
  }
}
```

#### ticket.closed

```json
{
  "event": "ticket.closed",
  "data": {
    "id": "ticket_001",
    "closedBy": "usr_tech_001",
    "closedAt": "2026-07-17T22:00:00.000Z"
  }
}
```

#### notification.created

```json
{
  "event": "notification.created",
  "data": {
    "id": "notif_001",
    "userId": "usr_001",
    "title": "Nuevo ticket asignado",
    "read": false
  }
}
```

### Eventos enviados por el cliente

#### subscribe

```json
{
  "event": "subscribe",
  "data": {
    "channel": "organization:org_001"
  }
}
```

#### unsubscribe

```json
{
  "event": "unsubscribe",
  "data": {
    "channel": "organization:org_001"
  }
}
```

## Eventos RabbitMQ previstos

RabbitMQ se usa para eventos asincronos entre servicios.

### Exchange previsto

```txt
soporte360.events
```

### Routing keys previstas

```txt
ticket.created
ticket.updated
ticket.assigned
ticket.priority_changed
ticket.closed
notification.requested
billing.subscription_created
billing.payment_received
billing.subscription_cancelled
```

### Queues previstas

```txt
notifications.ticket-events
realtime.ticket-events
billing.payment-events
audit.domain-events
```

### Ejemplo ticket.created

```json
{
  "eventId": "evt_ticket_001",
  "eventName": "ticket.created",
  "occurredAt": "2026-07-17T20:30:00.000Z",
  "producer": "tickets-service",
  "version": "1.0",
  "data": {
    "ticketId": "ticket_001",
    "organizationId": "org_001",
    "createdBy": "usr_001",
    "priority": "high",
    "status": "open"
  }
}
```

### Ejemplo notification.requested

```json
{
  "eventId": "evt_notif_001",
  "eventName": "notification.requested",
  "occurredAt": "2026-07-17T20:31:00.000Z",
  "producer": "tickets-service",
  "version": "1.0",
  "data": {
    "userId": "tech_001",
    "type": "ticket_assigned",
    "title": "Ticket asignado",
    "message": "Se asigno un nuevo ticket"
  }
}
```

### Ejemplo billing.payment_received

```json
{
  "eventId": "evt_billing_001",
  "eventName": "billing.payment_received",
  "occurredAt": "2026-07-17T21:00:00.000Z",
  "producer": "billing-service",
  "version": "1.0",
  "data": {
    "organizationId": "org_001",
    "subscriptionId": "sub_001",
    "paymentId": "pay_001",
    "amount": 49.9,
    "currency": "USD",
    "status": "paid"
  }
}
```

## Paginacion

Query params estandar:

```txt
page=1
limit=10
```

Respuesta meta:

```json
{
  "page": 1,
  "limit": 10,
  "total": 100,
  "totalPages": 10
}
```

## Filtros y ordenamiento

Ejemplo:

```txt
GET /tickets?page=1&limit=10&status=open&priority=high&sortBy=createdAt&sortOrder=desc
```

Parametros previstos:

- `page`
- `limit`
- `search`
- `status`
- `priority`
- `role`
- `technicianId`
- `organizationId`
- `sortBy`
- `sortOrder`

## Versionado

La version inicial de la API es:

```txt
/api/v1
```

Reglas:

- Cambios compatibles se agregan dentro de `v1`.
- Cambios incompatibles deben crear una nueva version.
- Los contratos compartidos deben actualizarse en `packages/shared`.

## Estado actual

```txt
Estado: Documentacion inicial de API
Fase: Fase 1 - Monorepo + Docker + documentacion base
Proximo paso: Implementar endpoints reales en API Gateway y servicios internos
```
