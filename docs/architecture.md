# Arquitectura de Soporte360 TI

## Vision general

Soporte360 TI es una plataforma SaaS modular para gestion de soporte tecnico. Su arquitectura separa responsabilidades por dominio, tecnologia y tipo de carga de trabajo, con el objetivo de cubrir escenarios reales de desarrollo full stack, microservicios, procesamiento asincrono, comunicacion en tiempo real y operaciones transaccionales.

La solucion esta organizada como un monorepo que integra una aplicacion web, servicios backend Node.js / NestJS, un servicio Laravel para facturacion, un worker de notificaciones, paquetes compartidos y servicios de infraestructura local mediante Docker.

## Objetivos de arquitectura

- Separar responsabilidades por dominio funcional.
- Mantener una base escalable para agregar nuevos servicios.
- Facilitar el desarrollo local con infraestructura reproducible.
- Centralizar la entrada HTTP mediante un API Gateway.
- Desacoplar procesos pesados usando RabbitMQ.
- Permitir actualizaciones en tiempo real con WebSockets.
- Compartir contratos y tipos comunes entre modulos.
- Preparar el proyecto para testing, CI/CD y despliegue futuro.
- Mantener codigo claro, testeable y alineado a practicas profesionales.

## Diagrama textual

```txt
soporte360-ti/
|-- apps/
|   `-- web/
|       `-- Frontend React + TypeScript
|-- services/
|   |-- api-gateway/
|   |   `-- Entrada HTTP principal
|   |-- tickets-service/
|   |   `-- Dominio de tickets e incidencias
|   |-- realtime-service/
|   |   `-- Gateway WebSocket
|   |-- notifications-worker/
|   |   `-- Procesamiento asincrono
|   `-- billing-service/
|       `-- Facturacion y webhooks con Laravel
|-- packages/
|   `-- shared/
|       `-- Tipos, DTOs, constantes y contratos
|-- infra/
|   |-- mysql/
|   |-- redis/
|   `-- rabbitmq/
|-- docs/
|   |-- api.md
|   |-- architecture.md
|   |-- git-flow.md
|   `-- roadmap.md
|-- docker-compose.yml
|-- package.json
|-- package-lock.json
`-- README.md
```

## Responsabilidades por modulo

### apps/web

Aplicacion frontend construida con React, TypeScript y Vite.

Responsabilidades:

- Mostrar el dashboard administrativo.
- Gestionar vistas de tickets, tecnicos, prioridades y SLA.
- Consumir APIs REST expuestas por el API Gateway.
- Mantener estado global con Zustand.
- Gestionar navegacion con React Router.
- Aplicar estilos con TailwindCSS.
- Integrar animaciones con Framer Motion.
- Conectarse al servicio real-time mediante WebSocket.
- Renderizar actualizaciones en tiempo real.
- Ejecutar pruebas unitarias con Vitest.

### services/api-gateway

Servicio de entrada principal para clientes externos.

Responsabilidades:

- Exponer endpoints REST publicos y privados.
- Validar autenticacion y autorizacion.
- Aplicar guards por roles.
- Validar payloads de entrada.
- Centralizar manejo de errores.
- Aplicar rate limiting.
- Registrar logs de entrada y salida.
- Orquestar llamadas hacia servicios internos.
- Mantener una superficie de API estable para el frontend.

### services/tickets-service

Servicio responsable del dominio principal de incidencias.

Responsabilidades:

- Crear, consultar, actualizar y cerrar tickets.
- Gestionar estados de ticket.
- Gestionar prioridades.
- Asignar tecnicos.
- Aplicar reglas de SLA.
- Persistir informacion en MySQL mediante Prisma.
- Publicar eventos de dominio hacia RabbitMQ.
- Mantener reglas de negocio aisladas del API Gateway.
- Preparar pruebas unitarias e integracion para el dominio de tickets.

### services/realtime-service

Servicio orientado a comunicacion en tiempo real.

Responsabilidades:

- Exponer un WebSocket Gateway.
- Autenticar conexiones WebSocket.
- Gestionar canales por usuario, tecnico, rol u organizacion.
- Emitir eventos de tickets creados.
- Emitir eventos de tickets actualizados.
- Emitir eventos de tickets cerrados.
- Notificar cambios relevantes al dashboard.
- Sincronizar estado visual del frontend sin recargar la pagina.

### services/notifications-worker

Worker encargado del procesamiento asincrono de notificaciones.

Responsabilidades:

- Consumir mensajes desde RabbitMQ.
- Procesar eventos emitidos por servicios de dominio.
- Simular envio de correos o alertas.
- Implementar reintentos controlados.
- Registrar errores de procesamiento.
- Evitar que tareas lentas bloqueen requests HTTP.
- Preparar una base para integraciones futuras con email, SMS o push notifications.

### services/billing-service

Servicio Laravel dedicado a procesos transaccionales de facturacion.

Responsabilidades:

- Gestionar planes y suscripciones empresariales.
- Simular pagos.
- Recibir webhooks de pago.
- Ejecutar jobs y events de Laravel.
- Persistir operaciones transaccionales en MySQL.
- Separar la logica financiera del resto de servicios.
- Preparar integraciones futuras con pasarelas de pago.

### packages/shared

Paquete compartido para contratos y utilidades comunes.

Responsabilidades:

- Definir tipos compartidos.
- Definir DTOs base.
- Definir constantes de dominio.
- Definir contratos de eventos.
- Evitar duplicacion entre frontend y backend.
- Mantener compatibilidad entre servicios.

### infra

Carpeta destinada a configuracion de infraestructura.

Responsabilidades:

- Centralizar configuracion tecnica de MySQL.
- Centralizar configuracion tecnica de Redis.
- Centralizar configuracion tecnica de RabbitMQ.
- Mantener archivos preparados para ajustes de entorno local o futuro despliegue.

## Flujo de creacion de ticket

```txt
1. Usuario completa formulario de incidencia en apps/web
2. Frontend valida datos basicos del formulario
3. Frontend envia request REST al API Gateway
4. API Gateway valida autenticacion del usuario
5. API Gateway valida rol y permisos
6. API Gateway valida estructura del payload
7. API Gateway envia la operacion al Tickets Service
8. Tickets Service aplica reglas de negocio
9. Tickets Service asigna estado inicial y prioridad
10. Tickets Service persiste el ticket en MySQL
11. Tickets Service publica evento ticket.created en RabbitMQ
12. API Gateway retorna respuesta al frontend
13. Frontend muestra confirmacion y actualiza estado local
```

## Flujo de eventos con RabbitMQ

RabbitMQ se usa como broker de mensajes para desacoplar servicios y permitir procesamiento asincrono.

```txt
Tickets Service
|-- publica evento ticket.created
|-- publica evento ticket.updated
|-- publica evento ticket.closed

RabbitMQ
|-- recibe eventos de dominio
|-- enruta mensajes a colas configuradas
|-- mantiene mensajes pendientes hasta ser consumidos

Notifications Worker
|-- consume eventos relevantes
|-- procesa notificaciones
|-- aplica reintentos si ocurre un error
|-- registra resultado del procesamiento

Realtime Service
`-- puede consumir o recibir eventos para emitir actualizaciones por WebSocket
```

Eventos previstos:

- `ticket.created`
- `ticket.updated`
- `ticket.assigned`
- `ticket.priority_changed`
- `ticket.closed`
- `notification.requested`
- `billing.subscription_created`
- `billing.payment_received`

## Flujo real-time con WebSocket

El servicio real-time permite que el dashboard reciba cambios sin recargar la pagina.

```txt
1. Usuario inicia sesion en apps/web
2. Frontend abre conexion WebSocket con Realtime Service
3. Realtime Service valida token de autenticacion
4. Realtime Service registra al cliente en canales autorizados
5. Ocurre un cambio de ticket en Tickets Service
6. Se emite un evento de dominio
7. Realtime Service recibe o procesa el evento
8. Realtime Service envia mensaje a clientes conectados
9. Frontend recibe el evento
10. Frontend actualiza dashboard, listas, contadores o detalle del ticket
```

Canales previstos:

- `organization:{organizationId}`
- `user:{userId}`
- `technician:{technicianId}`
- `ticket:{ticketId}`
- `admin`

## Modelo de seguridad

La seguridad se organiza en capas para proteger entradas HTTP, conexiones WebSocket y operaciones internas.

### Autenticacion

- Uso previsto de JWT para sesiones de usuario.
- Tokens enviados desde frontend al API Gateway.
- Tokens validados antes de ejecutar operaciones privadas.
- Validacion de token en conexiones WebSocket.

### Autorizacion

Roles previstos:

- `admin`
- `manager`
- `technician`
- `client`

Reglas previstas:

- Admin puede gestionar configuracion global.
- Manager puede supervisar tickets, SLA y tecnicos.
- Technician puede atender tickets asignados.
- Client puede crear tickets y consultar sus propias incidencias.

### Proteccion de entrada

- Validacion estricta de DTOs.
- Sanitizacion de datos cuando aplique.
- Rate limiting en endpoints sensibles.
- Manejo centralizado de errores.
- Respuestas sin detalles internos del sistema.

### Seguridad interna

- Variables de entorno por servicio.
- Credenciales locales fuera del codigo fuente productivo.
- Comunicacion entre servicios mediante contratos definidos.
- Logs sin datos sensibles.

## Infraestructura Docker

La infraestructura local se define con Docker Compose.

Servicios actuales:

| Servicio | Imagen | Puerto local | Uso |
| --- | --- | --- | --- |
| MySQL | mysql:8.4 | 3307 | Base de datos principal |
| Redis | redis:7.4-alpine | 6380 | Cache, sesiones temporales y soporte para colas ligeras |
| RabbitMQ | rabbitmq:3.13-management-alpine | 5673 | Broker de mensajes |
| RabbitMQ UI | rabbitmq:3.13-management-alpine | 15673 | Panel web de administracion |

Red local:

```txt
soporte360_network
```

Volumen persistente:

```txt
soporte360_mysql_data
```

Credenciales locales principales:

```txt
MySQL
Database: soporte360
User: soporte360
Password: soporte360
Root password: root

RabbitMQ
User: soporte360
Password: soporte360
```

## Estrategia de escalabilidad

La arquitectura esta pensada para crecer de forma progresiva.

Estrategias:

- Escalar horizontalmente servicios stateless como API Gateway.
- Separar dominios en servicios independientes.
- Procesar tareas lentas mediante workers.
- Usar RabbitMQ para desacoplar productores y consumidores.
- Usar Redis para cache y rate limiting.
- Mantener contratos compartidos en `packages/shared`.
- Evitar dependencias directas innecesarias entre servicios.
- Separar carga HTTP, carga asincrona y carga real-time.
- Preparar cada servicio para despliegue independiente en una etapa futura.

Puntos de crecimiento futuros:

- Multiples workers para notificaciones.
- Multiples instancias del API Gateway.
- Separacion de bases de datos por dominio.
- Balanceador de carga para servicios HTTP.
- Redis compartido para sesiones, cache y pub/sub.
- Observabilidad centralizada.

## Estrategia de observabilidad

La observabilidad debe permitir entender el estado del sistema durante desarrollo y en una futura etapa productiva.

Practicas previstas:

- Logs estructurados por servicio.
- Correlation ID por request.
- Registro de eventos publicados y consumidos.
- Registro de errores de workers.
- Registro de conexiones WebSocket.
- Metricas basicas de latencia y throughput.
- Health checks por servicio.
- Trazabilidad de operaciones criticas.

Eventos relevantes para observar:

- Creacion de tickets.
- Actualizacion de tickets.
- Cierre de tickets.
- Publicacion de eventos RabbitMQ.
- Consumo fallido de mensajes.
- Reintentos de workers.
- Conexiones WebSocket abiertas y cerradas.
- Errores de autenticacion.
- Errores de autorizacion.

## Decisiones tecnicas

### Monorepo

Se usa un monorepo para centralizar frontend, servicios, paquetes compartidos, infraestructura y documentacion. Esto facilita la coordinacion inicial del proyecto y permite evolucionar modulos de forma ordenada.

### NPM Workspaces

NPM Workspaces permite administrar dependencias y scripts de varios paquetes desde la raiz del proyecto.

### React + TypeScript

React con TypeScript permite construir una interfaz moderna, mantenible y con tipado estatico para reducir errores.

### NestJS

NestJS se usa para servicios Node.js por su arquitectura modular, soporte para inyeccion de dependencias, validaciones, guards, interceptors y testing.

### Laravel

Laravel se usa en Billing Service para practicar un backend transaccional robusto, jobs, events, Eloquent y webhooks.

### MySQL

MySQL se usa como base de datos principal por su estabilidad, madurez y uso amplio en aplicaciones empresariales.

### Redis

Redis se considera para cache, sesiones temporales, rate limiting y soporte operativo de tareas rapidas.

### RabbitMQ

RabbitMQ se usa para mensajeria asincrona, eventos de dominio y desacoplamiento entre servicios.

### WebSockets

WebSockets permiten actualizar el dashboard en tiempo real sin depender de polling constante.

### Docker Compose

Docker Compose permite levantar infraestructura local de forma reproducible y cercana a un entorno real.

## Estado arquitectonico actual

```txt
Fase actual: Fase 1 - Monorepo + Docker + documentacion base
Estado: Arquitectura definida a nivel base
Proximo paso: Implementacion de apps/web y servicios iniciales
```
