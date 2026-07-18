# Git Flow para Soporte360 TI

## Objetivo

Esta guia define el flujo de trabajo Git para Soporte360 TI. El objetivo es mantener un desarrollo ordenado, profesional y facil de escalar, separando trabajo en progreso, integracion, releases y correcciones urgentes.

Git Flow permite que el proyecto avance por fases sin mezclar cambios incompletos con versiones estables. Tambien facilita revisiones por pull request, control de calidad, historial claro y preparacion para CI/CD.

## Ramas principales

### main

La rama `main` representa el estado estable del proyecto.

Reglas:

- Debe contener solo codigo listo para release.
- No se debe trabajar directamente sobre `main`.
- Solo recibe merges desde ramas `release/*` o `hotfix/*`.
- Cada merge importante debe estar asociado a una version o correccion estable.
- Debe poder compilar y pasar pruebas en todo momento.

Uso previsto:

```txt
main = produccion o version estable
```

### develop

La rama `develop` representa la integracion activa del proyecto.

Reglas:

- Recibe merges desde ramas `feature/*`.
- Debe mantenerse funcional.
- Sirve como base para nuevas features.
- Sirve como base para crear ramas `release/*`.
- No debe contener experimentos rotos o cambios incompletos sin control.

Uso previsto:

```txt
develop = integracion de desarrollo
```

## Ramas feature

Las ramas `feature/*` se usan para desarrollar funcionalidades nuevas.

Formato:

```txt
feature/<scope>-<descripcion-corta>
```

Ejemplos:

```txt
feature/web-dashboard-layout
feature/api-auth-jwt
feature/tickets-crud
feature/realtime-ticket-events
feature/billing-subscriptions
```

Reglas:

- Deben crearse desde `develop`.
- Deben enfocarse en una sola funcionalidad o modulo.
- Deben tener commits claros y pequenos.
- Deben terminar en pull request hacia `develop`.
- Deben eliminarse despues del merge.

## Ramas release

Las ramas `release/*` se usan para preparar una version estable.

Formato:

```txt
release/v<major>.<minor>.<patch>
```

Ejemplos:

```txt
release/v0.1.0
release/v0.2.0
release/v1.0.0
```

Reglas:

- Deben crearse desde `develop`.
- Solo deben incluir ajustes finales, documentacion, versionado y fixes menores.
- No deben incluir features grandes nuevas.
- Deben hacer merge hacia `main`.
- Tambien deben hacer merge de vuelta hacia `develop`.

## Ramas hotfix

Las ramas `hotfix/*` se usan para corregir errores criticos en `main`.

Formato:

```txt
hotfix/<descripcion-corta>
```

Ejemplos:

```txt
hotfix/docker-compose-mysql-port
hotfix/auth-token-expiration
hotfix/billing-webhook-validation
```

Reglas:

- Deben crearse desde `main`.
- Deben corregir solo el problema urgente.
- Deben hacer merge hacia `main`.
- Tambien deben hacer merge hacia `develop`.
- Deben incluir pruebas o validacion cuando aplique.

## Convencion de nombres de ramas

Usar nombres en minusculas, separados por guiones.

Formato general:

```txt
<tipo>/<scope>-<descripcion-corta>
```

Tipos permitidos:

```txt
feature
release
hotfix
chore
docs
refactor
test
```

Scopes recomendados:

```txt
web
api
tickets
realtime
worker
billing
shared
infra
docs
root
```

Ejemplos validos:

```txt
feature/web-ticket-list
feature/api-auth-login
feature/tickets-prisma-schema
feature/realtime-websocket-gateway
feature/worker-rabbitmq-consumer
feature/billing-payment-webhook
docs/api-initial-contract
chore/root-workspaces-config
refactor/shared-domain-types
test/tickets-service-unit-tests
```

Ejemplos no recomendados:

```txt
feature/cambios
feature/nuevo
feature/test
mi-rama
cosas-piero
```

## Convencion de commits

El proyecto usa Conventional Commits.

Formato:

```txt
<type>(<scope>): <description>
```

Tipos recomendados:

| Tipo | Uso |
| --- | --- |
| feat | Nueva funcionalidad |
| fix | Correccion de bug |
| docs | Cambios de documentacion |
| style | Formato sin cambio funcional |
| refactor | Refactor sin cambio de comportamiento |
| test | Pruebas nuevas o ajustadas |
| chore | Configuracion, tooling o mantenimiento |
| build | Cambios de build o dependencias |
| ci | Cambios de CI/CD |
| perf | Mejora de rendimiento |

Scopes recomendados:

```txt
root
web
api
tickets
realtime
worker
billing
shared
infra
docs
docker
```

Ejemplos:

```txt
feat(web): add dashboard layout
feat(api): add jwt login endpoint
feat(tickets): add ticket creation flow
feat(realtime): add websocket event contract
feat(worker): add rabbitmq consumer draft
feat(billing): add subscription model
docs(readme): update project overview
docs(api): add initial endpoint contract
chore(root): configure npm workspaces
chore(docker): add mysql redis rabbitmq services
fix(api): validate missing authorization header
test(tickets): add ticket priority unit tests
```

Reglas:

- Usar mensajes cortos y claros.
- Escribir el commit en ingles tecnico simple.
- Un commit debe representar una unidad logica de cambio.
- Evitar commits genericos como `update`, `fix`, `changes` o `final`.
- No mezclar cambios no relacionados en el mismo commit.

## Flujo para crear feature

1. Actualizar `develop`.

```bash
git checkout develop
git pull origin develop
```

2. Crear rama feature.

```bash
git checkout -b feature/web-dashboard-layout
```

3. Trabajar en los cambios.

```bash
git status
```

4. Agregar archivos modificados.

```bash
git add apps/web
git add packages/shared
```

5. Crear commits con Conventional Commits.

```bash
git commit -m "feat(web): add dashboard layout"
```

6. Publicar rama remota.

```bash
git push -u origin feature/web-dashboard-layout
```

7. Crear pull request hacia `develop`.

```txt
base: develop
compare: feature/web-dashboard-layout
```

## Flujo para merge a develop

Antes de hacer merge:

```bash
git checkout feature/web-dashboard-layout
git pull origin feature/web-dashboard-layout
git checkout develop
git pull origin develop
git checkout feature/web-dashboard-layout
git merge develop
```

Ejecutar validaciones:

```bash
npm run lint
npm run test
npm run build
```

Subir cambios si hubo merge con `develop`:

```bash
git push origin feature/web-dashboard-layout
```

Luego hacer merge mediante pull request hacia `develop`.

Despues del merge:

```bash
git checkout develop
git pull origin develop
git branch -d feature/web-dashboard-layout
git push origin --delete feature/web-dashboard-layout
```

## Flujo para release

1. Crear rama release desde `develop`.

```bash
git checkout develop
git pull origin develop
git checkout -b release/v0.1.0
```

2. Ajustar documentacion, version y detalles finales.

```bash
git status
git add README.md docs package.json package-lock.json
git commit -m "chore(release): prepare v0.1.0"
```

3. Ejecutar validaciones.

```bash
npm run lint
npm run test
npm run build
docker compose config
```

4. Publicar rama release.

```bash
git push -u origin release/v0.1.0
```

5. Crear pull request hacia `main`.

```txt
base: main
compare: release/v0.1.0
```

6. Despues del merge a `main`, crear tag.

```bash
git checkout main
git pull origin main
git tag v0.1.0
git push origin v0.1.0
```

7. Fusionar cambios de release hacia `develop`.

```bash
git checkout develop
git pull origin develop
git merge main
git push origin develop
```

8. Eliminar rama release.

```bash
git branch -d release/v0.1.0
git push origin --delete release/v0.1.0
```

## Flujo para hotfix

1. Crear hotfix desde `main`.

```bash
git checkout main
git pull origin main
git checkout -b hotfix/docker-compose-mysql-port
```

2. Corregir el problema.

```bash
git status
git add docker-compose.yml
git commit -m "fix(docker): correct mysql local port"
```

3. Ejecutar validaciones relacionadas.

```bash
docker compose config
npm run test
```

4. Publicar rama.

```bash
git push -u origin hotfix/docker-compose-mysql-port
```

5. Crear pull request hacia `main`.

```txt
base: main
compare: hotfix/docker-compose-mysql-port
```

6. Despues del merge a `main`, crear tag patch si aplica.

```bash
git checkout main
git pull origin main
git tag v0.1.1
git push origin v0.1.1
```

7. Fusionar hotfix hacia `develop`.

```bash
git checkout develop
git pull origin develop
git merge main
git push origin develop
```

8. Eliminar rama hotfix.

```bash
git branch -d hotfix/docker-compose-mysql-port
git push origin --delete hotfix/docker-compose-mysql-port
```

## Reglas para pull request

Cada pull request debe incluir:

- Titulo claro con formato similar a Conventional Commits.
- Descripcion breve del cambio.
- Lista de archivos o modulos afectados.
- Evidencia de pruebas o validacion.
- Notas de riesgo si aplica.
- Capturas si el cambio afecta UI.
- Referencia a issue o fase del roadmap si existe.

Checklist sugerido:

```txt
- [ ] El codigo compila correctamente.
- [ ] Las pruebas pasan.
- [ ] La documentacion fue actualizada si aplica.
- [ ] No hay cambios no relacionados.
- [ ] No se incluyen secretos ni credenciales privadas.
- [ ] El nombre de rama sigue la convencion.
- [ ] Los commits siguen Conventional Commits.
```

Reglas de merge:

- Feature branches hacen PR hacia `develop`.
- Release branches hacen PR hacia `main`.
- Hotfix branches hacen PR hacia `main` y luego se integran a `develop`.
- No hacer merge directo a `main`.
- No hacer force push sobre ramas compartidas sin coordinacion.
- Resolver conflictos antes de solicitar revision final.

## Resolucion de conflictos

1. Actualizar rama base.

```bash
git checkout develop
git pull origin develop
```

2. Volver a la rama de trabajo.

```bash
git checkout feature/tickets-crud
```

3. Integrar cambios de `develop`.

```bash
git merge develop
```

4. Revisar archivos con conflicto.

```bash
git status
```

5. Editar los archivos y resolver marcas de conflicto.

Marcas comunes:

```txt
<<<<<<< HEAD
codigo actual de la rama
=======
codigo entrante
>>>>>>> develop
```

6. Agregar archivos resueltos.

```bash
git add services/tickets-service
git add packages/shared
```

7. Finalizar merge.

```bash
git commit
```

8. Ejecutar validaciones.

```bash
npm run lint
npm run test
npm run build
```

9. Subir rama actualizada.

```bash
git push origin feature/tickets-crud
```

Recomendaciones:

- Resolver conflictos entendiendo el contexto, no borrando bloques sin revisar.
- Priorizar contratos compartidos cuando el conflicto afecte `packages/shared`.
- Validar endpoints y tipos si el conflicto afecta API.
- Ejecutar pruebas relacionadas antes de pedir merge.

## Buenas practicas

- Trabajar siempre desde una rama especifica.
- Mantener ramas cortas y enfocadas.
- Hacer commits pequenos y frecuentes.
- Escribir mensajes de commit claros.
- Actualizar `develop` antes de iniciar una feature.
- Ejecutar pruebas antes de abrir pull request.
- Actualizar documentacion cuando cambie arquitectura, API o comandos.
- No subir archivos `.env` con secretos reales.
- No subir dependencias generadas innecesarias si el proyecto no las requiere.
- Revisar `git status` antes de cada commit.
- Revisar `git diff` antes de confirmar cambios.
- Evitar mezclar refactors con features grandes.
- Mantener `main` estable.
- Mantener `develop` usable.
- Eliminar ramas remotas despues del merge.

## Comandos utiles para este proyecto

Ver estado:

```bash
git status
```

Ver cambios:

```bash
git diff
```

Ver ramas locales:

```bash
git branch
```

Ver ramas remotas:

```bash
git branch -r
```

Cambiar a `develop`:

```bash
git checkout develop
```

Crear feature de documentacion:

```bash
git checkout -b feature/docs-api-contract
```

Crear feature de frontend:

```bash
git checkout -b feature/web-dashboard
```

Crear feature de API Gateway:

```bash
git checkout -b feature/api-gateway-auth
```

Crear feature de tickets:

```bash
git checkout -b feature/tickets-service-crud
```

Crear feature de Docker:

```bash
git checkout -b feature/infra-docker-healthchecks
```

Agregar documentacion:

```bash
git add README.md docs
git commit -m "docs(root): update project documentation"
```

Agregar cambios de Docker:

```bash
git add docker-compose.yml infra
git commit -m "chore(docker): update local infrastructure"
```

Agregar cambios de API:

```bash
git add services/api-gateway packages/shared docs/api.md
git commit -m "feat(api): add auth endpoint contracts"
```

Agregar cambios de tickets:

```bash
git add services/tickets-service packages/shared
git commit -m "feat(tickets): add ticket domain base"
```

Validar proyecto:

```bash
npm run lint
npm run test
npm run build
docker compose config
```

Publicar rama:

```bash
git push -u origin feature/docs-api-contract
```

Actualizar rama local con remoto:

```bash
git pull origin develop
```

Eliminar rama local ya integrada:

```bash
git branch -d feature/docs-api-contract
```

Eliminar rama remota ya integrada:

```bash
git push origin --delete feature/docs-api-contract
```

## Flujo recomendado por fase

### Fase 1: Monorepo + Docker + documentacion

Ramas sugeridas:

```txt
feature/root-workspaces
feature/infra-docker-compose
feature/docs-base
```

Commits sugeridos:

```txt
chore(root): configure npm workspaces
chore(docker): add mysql redis rabbitmq services
docs(root): add base project documentation
docs(api): add initial api contract
docs(architecture): add system architecture guide
```

### Fase 2: Frontend React profesional

Ramas sugeridas:

```txt
feature/web-vite-setup
feature/web-dashboard-layout
feature/web-ticket-list
feature/web-realtime-client
```

Commits sugeridos:

```txt
feat(web): initialize react vite app
feat(web): add dashboard layout
feat(web): add ticket list view
feat(web): add websocket client
```

### Fase 3: Backend y servicios

Ramas sugeridas:

```txt
feature/api-gateway-base
feature/api-auth-jwt
feature/tickets-service-base
feature/realtime-service-base
feature/worker-rabbitmq-base
feature/billing-laravel-base
```

Commits sugeridos:

```txt
feat(api): initialize api gateway
feat(api): add jwt authentication
feat(tickets): initialize tickets service
feat(realtime): initialize websocket gateway
feat(worker): initialize notifications worker
feat(billing): initialize laravel billing service
```

## Estado actual

```txt
Estado: Guia Git Flow inicial
Fase: Fase 1 - Monorepo + Docker + documentacion base
Proximo paso: Usar ramas feature para implementar apps/web y servicios iniciales
```
