# Soporte360 TI

Plataforma SaaS de soporte TI para gestionar incidencias, tecnicos, SLA, notificaciones en tiempo real, webhooks, colas de procesamiento y facturacion empresarial.

## Objetivo

Construir una solucion full stack moderna orientada a practicas pre profesionales en el area de TI, cubriendo backend con microservicios, backend Laravel transaccional, frontend React avanzado, Docker, testing y Git Flow.

El proyecto busca funcionar como una base profesional para aprender, practicar y demostrar competencias reales de desarrollo de software moderno, integrando arquitectura modular, infraestructura local reproducible y documentacion tecnica clara.

## Stack principal

### Frontend

- React
- TypeScript
- Vite
- TailwindCSS
- Zustand
- React Router
- Framer Motion
- WebSockets
- Vitest

### Backend Node.js / NestJS

- Node.js 22+
- TypeScript
- NestJS
- Prisma
- MySQL
- Redis
- RabbitMQ
- WebSocket Gateways
- Jest

### Backend Laravel

- PHP 8.3+
- Laravel
- Eloquent
- Jobs
- Queues
- Events
- Webhooks
- PHPUnit

### Infraestructura

- Docker
- Docker Compose
- MySQL 8.4
- Redis 7.4
- RabbitMQ 3.13
- WSL 2
- NPM Workspaces
- Git Flow

## Arquitectura

```txt
soporte360-ti/
|-- apps/
|   `-- web/
|-- services/
|   |-- api-gateway/
|   |-- tickets-service/
|   |-- realtime-service/
|   |-- notifications-worker/
|   `-- billing-service/
|-- packages/
|   `-- shared/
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

### Componentes principales

- `apps/web`: aplicacion frontend React para dashboard, tickets, tecnicos y vistas administrativas.
- `services/api-gateway`: punto de entrada REST para clientes y coordinacion con servicios internos.
- `services/tickets-service`: dominio de incidencias, estados, prioridades, asignacion y SLA.
- `services/realtime-service`: servicio WebSocket para eventos y actualizaciones en tiempo real.
- `services/notifications-worker`: worker para procesamiento asincrono de notificaciones.
- `services/billing-service`: servicio Laravel para facturacion, pagos simulados, jobs y webhooks.
- `packages/shared`: tipos, DTOs, constantes y contratos compartidos entre aplicaciones y servicios.
- `infra`: configuracion tecnica para servicios de infraestructura.
- `docs`: documentacion de arquitectura, API, Git Flow y roadmap.

## Servicios Docker

| Servicio | Imagen | Contenedor | Puerto local | Puerto interno | Uso |
| --- | --- | --- | --- | --- | --- |
| MySQL | mysql:8.4 | soporte360_mysql | 3307 | 3306 | Base de datos principal |
| Redis | redis:7.4-alpine | soporte360_redis | 6380 | 6379 | Cache, sesiones y colas ligeras |
| RabbitMQ | rabbitmq:3.13-management-alpine | soporte360_rabbitmq | 5673 | 5672 | Broker de mensajes |
| RabbitMQ UI | rabbitmq:3.13-management-alpine | soporte360_rabbitmq | 15673 | 15672 | Panel de administracion |

### Credenciales locales

```txt
MySQL
Host: localhost
Port: 3307
Database: soporte360
User: soporte360
Password: soporte360
Root password: root

Redis
Host: localhost
Port: 6380

RabbitMQ
AMQP URL: amqp://soporte360:soporte360@localhost:5673
Management URL: http://localhost:15673
User: soporte360
Password: soporte360
```

## Comandos principales

Instalar dependencias:

```bash
npm install
```

Validar Docker Compose:

```bash
docker compose config
```

Levantar infraestructura local:

```bash
npm run docker:up
```

Levantar infraestructura local usando Docker directamente:

```bash
docker compose up -d
```

Ver logs de servicios Docker:

```bash
npm run docker:logs
```

Ver contenedores activos:

```bash
docker ps
```

Detener infraestructura local:

```bash
npm run docker:down
```

Detener infraestructura local usando Docker directamente:

```bash
docker compose down
```

Ejecutar todo el entorno de desarrollo:

```bash
npm run dev
```

Ejecutar solo el frontend:

```bash
npm run dev:web
```

Ejecutar servicios backend por separado:

```bash
npm run dev:api
npm run dev:tickets
npm run dev:realtime
npm run dev:worker
```

Ejecutar validaciones generales:

```bash
npm run lint
npm run test
npm run build
```

## Accesos locales

| Recurso | Acceso |
| --- | --- |
| Frontend Web | http://localhost:5173 |
| API Gateway | http://localhost:3000 |
| Tickets Service | http://localhost:3001 |
| Realtime Service | ws://localhost:3002 |
| Billing Service | http://localhost:8000 |
| RabbitMQ Management | http://localhost:15673 |
| MySQL | localhost:3307 |
| Redis | localhost:6380 |

### RabbitMQ Management

```txt
URL: http://localhost:15673
User: soporte360
Password: soporte360
```

### MySQL

```txt
Host: localhost
Port: 3307
Database: soporte360
User: soporte360
Password: soporte360
```

### Redis

```txt
Host: localhost
Port: 6380
```

## Perfiles tecnicos cubiertos

- Frontend Developer: React, TypeScript, Vite, TailwindCSS, rutas, estado global, consumo de APIs y UI responsive.
- Backend Developer Node.js: NestJS, APIs REST, Prisma, MySQL, validaciones, seguridad, eventos y testing.
- Backend Developer Laravel: Eloquent, jobs, queues, events, webhooks, transacciones y PHPUnit.
- Full Stack Developer: integracion entre frontend, backend, base de datos, colas y tiempo real.
- DevOps Junior: Docker, Docker Compose, servicios locales, puertos, credenciales y flujo de entorno reproducible.
- QA Developer: pruebas unitarias, pruebas de integracion, validacion de flujos y control de calidad.
- Software Architect Junior: separacion por dominios, microservicios, contratos compartidos, eventos y escalabilidad.

## Fases de desarrollo

### Fase 1: Monorepo, Docker y documentacion base

- Crear estructura principal del proyecto.
- Configurar `package.json` raiz con workspaces.
- Configurar `docker-compose.yml`.
- Levantar MySQL, Redis y RabbitMQ.
- Crear documentacion base en `README.md` y `docs`.

### Fase 2: Frontend React profesional

- Inicializar `apps/web`.
- Configurar React, TypeScript y Vite.
- Configurar TailwindCSS.
- Crear layout principal.
- Crear dashboard administrativo.
- Crear vistas para tickets, tecnicos y SLA.
- Configurar rutas con React Router.
- Configurar estado global con Zustand.
- Preparar consumo de APIs REST.
- Preparar conexion WebSocket.

### Fase 3: API Gateway

- Inicializar `services/api-gateway`.
- Configurar NestJS y TypeScript.
- Crear estructura modular.
- Implementar rutas principales.
- Implementar autenticacion JWT.
- Implementar guards por roles.
- Agregar validaciones.
- Agregar manejo centralizado de errores.
- Preparar comunicacion con servicios internos.

### Fase 4: Tickets Service

- Inicializar `services/tickets-service`.
- Configurar Prisma.
- Modelar entidades de tickets.
- Modelar estados, prioridades y tecnicos.
- Implementar CRUD de incidencias.
- Implementar reglas de SLA.
- Persistir datos en MySQL.
- Publicar eventos hacia RabbitMQ.

### Fase 5: Realtime Service

- Inicializar `services/realtime-service`.
- Configurar WebSocket Gateway.
- Crear canales por usuario, tecnico y organizacion.
- Emitir eventos de tickets creados.
- Emitir eventos de tickets actualizados.
- Emitir eventos de tickets cerrados.
- Integrar eventos con el frontend.

### Fase 6: Notifications Worker

- Inicializar `services/notifications-worker`.
- Configurar consumo de RabbitMQ.
- Procesar eventos de tickets.
- Simular envio de correos.
- Implementar reintentos.
- Implementar manejo de errores.
- Registrar trazabilidad basica.

### Fase 7: Billing Service Laravel

- Inicializar `services/billing-service`.
- Configurar Laravel.
- Modelar suscripciones empresariales.
- Simular pagos.
- Implementar webhooks.
- Implementar jobs y events.
- Manejar transacciones MySQL.
- Integrar eventos con el ecosistema.

### Fase 8: Calidad, testing y preparacion profesional

- Agregar pruebas unitarias.
- Agregar pruebas de integracion.
- Configurar linting por workspace.
- Configurar builds por servicio.
- Documentar endpoints en `docs/api.md`.
- Documentar Git Flow en `docs/git-flow.md`.
- Documentar roadmap en `docs/roadmap.md`.
- Preparar base para CI/CD.

## Estado actual

```txt
Fase actual: Fase 1 - Monorepo + Docker + documentacion base
Proxima fase: Fase 2 - Frontend React profesional
Estado general: Base inicial en desarrollo
```

### Disponible actualmente

- Monorepo `soporte360-ti`.
- Estructura base de carpetas.
- `package.json` raiz con scripts principales.
- `docker-compose.yml` con MySQL, Redis y RabbitMQ.
- Carpetas `apps`, `services`, `packages`, `infra` y `docs`.
- Documentacion base del proyecto.

### Pendiente

- Inicializar `apps/web`.
- Inicializar servicios NestJS.
- Inicializar servicio Laravel.
- Crear variables `.env.example`.
- Implementar modelos de base de datos.
- Implementar endpoints.
- Implementar contratos compartidos.
- Implementar pruebas automatizadas.
- Preparar pipeline de calidad.

## Autor

```txt
Piero
```

Estudiante de Ingenieria de Sistemas enfocado en desarrollo de software moderno, programacion movil, backend, frontend, arquitectura e infraestructura para proyectos reales.
