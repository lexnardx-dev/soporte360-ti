# Roadmap de Soporte360 TI

## Vision del roadmap

Este roadmap define el orden profesional de desarrollo para Soporte360 TI. El objetivo es avanzar desde una base tecnica limpia hasta una plataforma SaaS funcional para gestion de soporte TI, cubriendo frontend, backend, microservicios, tiempo real, colas, facturacion, testing, observabilidad y preparacion para despliegue.

El roadmap esta organizado por fases para permitir ejecucion paso a paso, control de entregables y validacion clara antes de avanzar.

## Principios de ejecucion

- Construir primero la base estable del proyecto.
- Evitar agregar complejidad antes de tener flujos funcionales.
- Priorizar arquitectura clara y codigo mantenible.
- Validar cada fase con criterios de aceptacion.
- Documentar cambios importantes en `docs`.
- Mantener ramas feature pequenas y enfocadas.
- Ejecutar validaciones antes de integrar cambios.

## Fase 1: Monorepo, Docker y documentacion base

### Objetivos

- Crear la estructura principal del monorepo.
- Configurar scripts base del proyecto.
- Configurar infraestructura local con Docker Compose.
- Documentar arquitectura, API, Git Flow y roadmap.

### Entregables

- `package.json` raiz con NPM Workspaces.
- `docker-compose.yml` con MySQL, Redis y RabbitMQ.
- Carpetas `apps`, `services`, `packages`, `infra` y `docs`.
- `README.md` completo.
- `docs/architecture.md` completo.
- `docs/api.md` completo.
- `docs/git-flow.md` completo.
- `docs/roadmap.md` completo.

### Criterios de aceptacion

- El proyecto tiene estructura base clara.
- `npm install` funciona en la raiz.
- `docker compose config` valida correctamente.
- Los servicios Docker definidos tienen puertos documentados.
- Toda la documentacion base esta en Markdown claro.
- La documentacion usa solo caracteres ASCII cuando se requiera.

## Fase 2: Frontend React profesional

### Objetivos

- Inicializar la aplicacion web en `apps/web`.
- Construir la base visual profesional del dashboard.
- Preparar rutas, estado global y componentes reutilizables.
- Dejar listo el frontend para consumir APIs.

### Entregables

- App React + TypeScript + Vite.
- TailwindCSS configurado.
- React Router configurado.
- Zustand configurado.
- Layout principal con sidebar, header y area de contenido.
- Pantallas base para dashboard, tickets, tecnicos, SLA y billing.
- Componentes base para tabla, formulario, modal, badge, button y card.
- Cliente HTTP base.
- Cliente WebSocket base.
- Pruebas iniciales con Vitest.

### Criterios de aceptacion

- `npm run dev:web` levanta la app.
- La UI se visualiza correctamente en desktop.
- Las rutas principales existen.
- El estado global tiene estructura inicial.
- Los componentes base son reutilizables.
- No hay errores de TypeScript.
- La app puede preparar requests hacia el API Gateway.

## Fase 3: API Gateway

### Objetivos

- Inicializar `services/api-gateway`.
- Crear la entrada HTTP principal del sistema.
- Implementar autenticacion y autorizacion base.
- Preparar contratos iniciales para el frontend.

### Entregables

- Proyecto NestJS en `services/api-gateway`.
- Configuracion TypeScript.
- Modulos base.
- Health check.
- Auth module.
- JWT strategy.
- Roles guard.
- Validation pipe.
- Exception filter.
- Endpoints base segun `docs/api.md`.
- Pruebas unitarias iniciales.

### Criterios de aceptacion

- `npm run dev:api` levanta el API Gateway.
- Existe endpoint de health check.
- Login retorna estructura de respuesta estandar.
- Endpoints protegidos requieren JWT.
- Roles basicos estan definidos.
- Errores usan formato estandar.
- Pruebas base pasan.

## Fase 4: Shared Package

### Objetivos

- Centralizar contratos compartidos.
- Evitar duplicacion entre frontend y backend.
- Definir tipos de dominio y eventos.

### Entregables

- Paquete `packages/shared` inicializado.
- Tipos para User, Ticket, Technician, SLA, Notification y Billing.
- DTOs base.
- Enums de status, priority, role y event names.
- Contratos de eventos RabbitMQ.
- Contratos de eventos WebSocket.
- Exportaciones limpias desde `index.ts`.

### Criterios de aceptacion

- El paquete compila.
- Frontend y servicios pueden importar tipos compartidos.
- No hay ciclos de dependencias.
- Los nombres coinciden con `docs/api.md`.
- Los contratos principales estan tipados.

## Fase 5: Tickets Service

### Objetivos

- Implementar el dominio principal de incidencias.
- Persistir tickets en MySQL.
- Publicar eventos de dominio.

### Entregables

- Proyecto NestJS en `services/tickets-service`.
- Prisma configurado.
- Schema inicial de tickets.
- CRUD de tickets.
- Asignacion de tecnicos.
- Cambio de estados.
- Reglas iniciales de prioridad y SLA.
- Publicacion de eventos a RabbitMQ.
- Pruebas unitarias del dominio.

### Criterios de aceptacion

- `npm run dev:tickets` levanta el servicio.
- Prisma conecta con MySQL local.
- Se puede crear un ticket.
- Se puede listar tickets.
- Se puede actualizar status.
- Se puede asignar tecnico.
- Crear ticket publica evento `ticket.created`.
- Las pruebas principales pasan.

## Fase 6: Realtime Service

### Objetivos

- Implementar comunicacion en tiempo real.
- Sincronizar el dashboard con eventos del sistema.
- Preparar canales por usuario, tecnico y organizacion.

### Entregables

- Proyecto NestJS en `services/realtime-service`.
- WebSocket Gateway.
- Autenticacion de conexiones.
- Canales previstos.
- Eventos `ticket.created`, `ticket.updated`, `ticket.assigned` y `ticket.closed`.
- Integracion inicial con frontend.
- Pruebas basicas del gateway.

### Criterios de aceptacion

- `npm run dev:realtime` levanta el servicio.
- El frontend puede abrir conexion WebSocket.
- La conexion valida token o modo mock inicial.
- El servicio puede emitir eventos a clientes conectados.
- El dashboard actualiza datos sin recargar.
- Eventos coinciden con `docs/api.md`.

## Fase 7: Notifications Worker

### Objetivos

- Procesar eventos asincronos.
- Consumir mensajes desde RabbitMQ.
- Simular notificaciones.

### Entregables

- Proyecto worker en `services/notifications-worker`.
- Conexion a RabbitMQ.
- Consumer para eventos de tickets.
- Handler para `notification.requested`.
- Reintentos basicos.
- Manejo de errores.
- Logs de procesamiento.
- Pruebas unitarias de handlers.

### Criterios de aceptacion

- `npm run dev:worker` levanta el worker.
- El worker conecta con RabbitMQ local.
- El worker consume eventos publicados.
- Los errores se registran.
- Los reintentos no bloquean el proceso.
- Los eventos procesados siguen contrato compartido.

## Fase 8: Billing Service Laravel

### Objetivos

- Implementar modulo transaccional de facturacion.
- Simular planes, suscripciones, pagos y webhooks.
- Integrar billing con eventos del ecosistema.

### Entregables

- Proyecto Laravel en `services/billing-service`.
- Configuracion de entorno local.
- Modelos para Plan, Subscription, Payment e Invoice.
- Endpoints base de billing.
- Webhooks simulados.
- Jobs y events de Laravel.
- Persistencia en MySQL.
- Pruebas con PHPUnit.

### Criterios de aceptacion

- El servicio Laravel levanta localmente.
- Se pueden listar planes.
- Se puede crear una suscripcion.
- Se puede simular un pago.
- Un webhook actualiza estado de pago.
- Jobs y events se ejecutan correctamente.
- Pruebas base pasan.

## Fase 9: Testing, calidad y observabilidad

### Objetivos

- Elevar confiabilidad del proyecto.
- Agregar pruebas transversales.
- Implementar observabilidad base.

### Entregables

- Pruebas unitarias por servicio.
- Pruebas de integracion para flujos criticos.
- Linting por workspace.
- Build por workspace.
- Logs estructurados.
- Request ID o correlation ID.
- Health checks por servicio.
- Documentacion actualizada de comandos de calidad.

### Criterios de aceptacion

- `npm run lint` pasa.
- `npm run test` pasa.
- `npm run build` pasa.
- Flujos criticos tienen pruebas.
- Logs incluyen servicio, nivel y contexto.
- Health checks responden correctamente.
- Documentacion refleja comandos reales.

## Fase 10: Preparacion para despliegue y MVP

### Objetivos

- Preparar una version MVP demostrable.
- Consolidar documentacion y flujos principales.
- Dejar base lista para CI/CD y despliegue futuro.

### Entregables

- MVP v0.1.0 funcional.
- Flujo completo de creacion de ticket.
- Dashboard con datos reales o mock controlado.
- Eventos RabbitMQ funcionando.
- WebSocket funcionando.
- Billing simulado funcionando.
- Variables `.env.example` por servicio.
- Docker Compose validado.
- Guia de ejecucion local actualizada.
- Checklist de release.

### Criterios de aceptacion

- Un usuario puede iniciar sesion.
- Un usuario puede crear un ticket.
- Un tecnico puede ser asignado.
- El dashboard recibe actualizacion real-time.
- El worker procesa un evento.
- Billing permite simular una suscripcion.
- El proyecto puede levantarse localmente siguiendo el README.
- La version puede etiquetarse como `v0.1.0`.

## Orden recomendado de implementacion

```txt
1. Completar documentacion base
2. Inicializar apps/web
3. Inicializar packages/shared
4. Inicializar services/api-gateway
5. Implementar auth mock o JWT base
6. Implementar tickets-service
7. Conectar API Gateway con tickets-service
8. Conectar frontend con API Gateway
9. Implementar realtime-service
10. Conectar frontend con WebSocket
11. Implementar notifications-worker
12. Integrar RabbitMQ con tickets-service y worker
13. Inicializar billing-service Laravel
14. Implementar billing simulado
15. Agregar pruebas y observabilidad
16. Preparar MVP v0.1.0
```

## Prioridades

### Prioridad alta

- Estructura del monorepo.
- Docker Compose funcional.
- Documentacion base.
- Frontend inicial.
- API Gateway.
- Auth base.
- Tickets CRUD.
- Flujo completo de creacion de ticket.

### Prioridad media

- Shared package completo.
- Realtime Service.
- Notifications Worker.
- Reglas SLA iniciales.
- Testing unitario.
- Logs estructurados.

### Prioridad baja

- Billing avanzado.
- Auditoria avanzada.
- CI/CD completo.
- Observabilidad centralizada.
- Escalado horizontal.
- Multi tenant avanzado.

## Riesgos tecnicos

| Riesgo | Impacto | Mitigacion |
| --- | --- | --- |
| Demasiados servicios antes de tener flujo funcional | Alto | Implementar primero API Gateway, shared y tickets |
| Contratos duplicados entre frontend y backend | Alto | Usar `packages/shared` desde fases tempranas |
| RabbitMQ mal integrado | Medio | Crear eventos simples y documentados primero |
| WebSocket sin autenticacion clara | Medio | Definir handshake y canales autorizados |
| Laravel aislado del monorepo | Medio | Documentar comandos y variables propias |
| Falta de pruebas | Alto | Agregar pruebas desde cada servicio base |
| Configuracion local compleja | Medio | Mantener Docker Compose simple y README actualizado |
| Cambios grandes en una sola rama | Medio | Usar Git Flow con ramas feature pequenas |
| Modelos de datos inconsistentes | Alto | Definir enums y DTOs en shared |
| Sobrecarga de alcance del MVP | Alto | Limitar v0.1.0 al flujo principal |

## Backlog inicial

### Documentacion

- Completar `README.md`.
- Completar `docs/architecture.md`.
- Completar `docs/api.md`.
- Completar `docs/git-flow.md`.
- Completar `docs/roadmap.md`.
- Crear checklist de release.

### Infraestructura

- Validar `docker-compose.yml`.
- Agregar `.env.example` raiz si aplica.
- Agregar `.env.example` por servicio.
- Agregar health checks a Docker Compose.
- Documentar credenciales locales.

### Frontend

- Inicializar Vite.
- Configurar TailwindCSS.
- Crear layout principal.
- Crear dashboard.
- Crear vista de tickets.
- Crear formulario de ticket.
- Crear vista de tecnicos.
- Crear vista de SLA.
- Crear cliente HTTP.
- Crear cliente WebSocket.

### Shared

- Crear tipos base.
- Crear enums de roles.
- Crear enums de ticket status.
- Crear enums de prioridad.
- Crear contratos REST.
- Crear contratos WebSocket.
- Crear contratos RabbitMQ.

### API Gateway

- Inicializar NestJS.
- Crear health check.
- Crear auth module.
- Crear users module.
- Crear proxy o cliente interno para tickets.
- Crear filtros de error.
- Crear guards.
- Crear validaciones.

### Tickets Service

- Inicializar NestJS.
- Configurar Prisma.
- Crear modelo Ticket.
- Crear modelo TicketComment.
- Crear modelo Technician.
- Crear CRUD de tickets.
- Crear asignacion de tecnico.
- Crear cambio de estado.
- Publicar eventos RabbitMQ.

### Realtime Service

- Inicializar Gateway WebSocket.
- Validar token.
- Crear canales.
- Emitir eventos de ticket.
- Integrar con frontend.

### Notifications Worker

- Conectar RabbitMQ.
- Consumir eventos de tickets.
- Simular envio de notificaciones.
- Agregar reintentos.
- Registrar errores.

### Billing Service

- Inicializar Laravel.
- Crear modelos base.
- Crear planes.
- Crear suscripciones.
- Crear pagos simulados.
- Crear webhooks.
- Emitir eventos de billing.

### Testing y calidad

- Agregar pruebas unitarias por modulo.
- Agregar pruebas de integracion de ticket creation.
- Configurar lint.
- Configurar build.
- Validar comandos del README.

## Definicion de MVP v0.1.0

MVP v0.1.0 representa la primera version demostrable de Soporte360 TI.

### Alcance incluido

- Monorepo funcional.
- Docker Compose con MySQL, Redis y RabbitMQ.
- Frontend React con dashboard base.
- API Gateway con auth base.
- Tickets Service con CRUD minimo.
- Creacion de tickets desde frontend.
- Asignacion basica de tecnico.
- Cambio de estado de ticket.
- Evento `ticket.created` publicado en RabbitMQ.
- Notifications Worker consumiendo un evento.
- Realtime Service emitiendo actualizacion al frontend.
- Billing Service con planes y suscripcion simulada.
- Documentacion base completa.

### Alcance excluido

- Pagos reales.
- Multi tenant avanzado.
- Auditoria avanzada.
- Reportes complejos.
- Panel administrativo final.
- CI/CD productivo completo.
- Despliegue cloud productivo.
- Integraciones reales de email, SMS o push.

### Criterios de aceptacion MVP

- El proyecto se levanta siguiendo `README.md`.
- Docker Compose inicia servicios requeridos.
- El frontend abre localmente.
- El API Gateway responde health check.
- Se puede crear un ticket desde la UI o API.
- El ticket se persiste en MySQL.
- Se publica un evento en RabbitMQ.
- El worker consume al menos un evento.
- El frontend recibe al menos una actualizacion por WebSocket.
- Billing permite crear una suscripcion simulada.
- Pruebas base pasan.
- La documentacion principal esta actualizada.

### Versionado MVP

```txt
Version: v0.1.0
Tipo: MVP
Estado esperado: Demostrable localmente
Rama release: release/v0.1.0
Tag final: v0.1.0
```

## Checklist por fase

```txt
Fase 1: Documentacion e infraestructura base
Fase 2: Frontend inicial
Fase 3: API Gateway
Fase 4: Shared package
Fase 5: Tickets Service
Fase 6: Realtime Service
Fase 7: Notifications Worker
Fase 8: Billing Service
Fase 9: Testing y observabilidad
Fase 10: MVP y release
```

## Estado actual

```txt
Estado: Roadmap inicial completo
Fase actual: Fase 1 - Monorepo + Docker + documentacion base
Proxima accion recomendada: Inicializar apps/web
Version objetivo: v0.1.0
```
