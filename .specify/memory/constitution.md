<!-- 
Sync Impact Report
- Version change: 1.12.0 → 1.13.0
- List of modified principles: 
  - IX. Stack Tecnológico y Configuración (Agregada restricción de formato SQL para Liquibase)
- Added sections: XI. Manejo de Excepciones y Respuestas de Error
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md (✅ no structural conflict, implicitly aligned)
  - .specify/templates/spec-template.md (✅ no structural conflict, implicitly aligned)
  - .specify/templates/tasks-template.md (✅ no structural conflict, implicitly aligned)
- Follow-up TODOs: Ninguno.
-->

# TCP Sentinel II Constitution

## Core Principles

### I. Fundamentos y Filosofía de Diseño
La arquitectura de capas tradicional es intrínsecamente vulnerable a la degradación técnica. Al cimentar el sistema sobre la base de datos, se fomenta un "Diseño Dirigido por la Persistencia" donde las reglas de negocio quedan supeditadas a los frameworks. La Arquitectura Hexagonal (Ports & Adapters) rompe esta opresión mediante la Inversión de Dependencias (DIP), situando el Dominio en el centro absoluto. 
Beneficios clave:
1. Independencia de tecnología: El núcleo es agnóstico a DB/UI (son "plugins").
2. Facilidad de pruebas (Testability): Aislamiento total del dominio, mocks sin frameworks.
3. Paralelismo: Desarrollo concurrente de frontend, backend y persistencia definiendo contratos.

### II. Convenciones de Nomenclatura y "Screaming Architecture"
Una arquitectura debe "gritar" su propósito. Los nombres deben reflejar la intención de negocio.
- **Servicios de Aplicación**: Estrechos y con verbos de negocio (ej. `SendMoneyService` en lugar de `AccountService`).
- **Controladores Segmentados**: Se prohíben controladores monolíticos. Cada controlador gestionará **estrictamente un (1) único endpoint** (ej. `RegisterAccountController` para POST /register). Si hay más de una operación, se debe crear otro controlador independiente.
- **Modelos**: `SendMoneyCommand` (entrada), `LoadAccountPort` / `UpdateAccountStatePort` (interfaces de salida).

### III. Organización de Código y Estructura de Paquetes
La estructura de paquetes debe reflejar el hexágono. Múltiples Bounded Contexts deben estar estrictamente separados y comunicarse solo a través de puertos.
Tanto para el proyecto backend como para el frontend, el código se organizará por funcionalidades ("features"). Dentro de cada feature, se aplicará estrictamente la estructura hexagonal.
Jerarquía por Feature (Backend y Frontend):
- `[nombre-del-feature]/`
  - `domain/`: Entidades ricas y lógica pura (o tipos/modelos e invariantes de negocio en el frontend).
  - `application/`:
    - `port/in/`: Interfaces de entrada (casos de uso) y Commands/Queries.
    - `port/out/`: Interfaces de salida (contratos que los adaptadores deben implementar).
    - `service/`: Implementación de los casos de uso (orquestadores).
  - `adapter/`:
    - `in/`: Implementaciones técnicas de entrada (ej. web controllers, componentes de UI en React).
    - `out/`: Implementaciones técnicas de salida (ej. persistencia, clientes HTTP/API).

### IV. Modelos de Entrada (Commands) y Validación Sintáctica
El Command es un objeto inmutable que garantiza que los datos que entran al núcleo son válidos.
- **Inmutabilidad**: Solo campos `private final`.
- **Sin @Builder / @Data**: Usar constructores directos (`@RequiredArgsConstructor`, `@Getter`) para obligar al compilador a actuar de red de seguridad al añadir/quitar campos.
- **Validación Sintáctica**: En el constructor (Bean Validation). Si falla, no llega a existir.
- **Sin compartir Commands**: Cada caso de uso tiene su propio Command.

### V. Capa de Aplicación: Casos de Uso y Servicios
El Servicio de Aplicación coordina el flujo entre entrada, dominio y salida. Es ciego a detalles técnicos.
- **Granularidad y Nomenclatura**: Los servicios solo podrán implementar un (1) único caso de uso (`UseCase`). La nomenclatura base se comparte estrictamente: `[Nombre]Command` o `[Nombre]Query`, `[Nombre]UseCase`, `[Nombre]Service` (Ej. `SendMoneyCommand`, `SendMoneyUseCase`, `SendMoneyService`).
- **Inyección de Dependencias**: Usar `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)` para inyectar puertos de forma limpia y mantener el constructor restringido. Prohibido el uso de la anotación `@Service`; los beans deben inicializarse explícitamente desde archivos de configuración (`@Configuration`) ubicados en el mismo paquete (`package-private`).
- **Transaccionalidad**: La gestión de transacciones (`@Transactional`) pertenece exclusivamente al Servicio de Aplicación, nunca a adaptadores.
- **Flujo de datos**: WebAdapter -> WebDTO -> (Map to Command) -> Command (Auto-validación) -> UseCase -> Application Service -> Domain Entity -> Port.out -> Persistence Adapter.

### VI. Modelo de Dominio: Rico vs. Anémico
Favorecemos el Rich Domain Model. Las entidades protegen sus propios invariantes.
- **Inmutabilidad de estado externo**: Usar `@Getter` únicamente. Prohibido usar `@Setter` o `@Data`. Los cambios de estado deben ocurrir mediante métodos con semántica de negocio (ej. `withdraw()`).
- **Instanciación**: Usar constructores a mano o constructores privados con métodos de fábrica estáticos (ej. `generateNew()`, `reconstitute()`) para garantizar un estado válido.
Checklist de Pureza:
1. **Zero Dependencies**: Sin imports de Spring, JPA o Jackson.
2. **Invariantes Protegidos**: Estado inválido imposible por diseño.
3. **Independencia de Persistencia**: Distinto al modelo de tablas (JPA).

### VII. Adaptadores y Puertos Estrechos (ISP)
Los adaptadores son conducidos por el núcleo. Aplicar estricta Segregación de Interfaces (ISP):
- **Granularidad de Puertos**: Los puertos (Ports) solo podrán tener un (1) único método en su interfaz. (Ej. `LoadAccountPort` en lugar de un `Repository` genérico).
- **Inyección en Adaptadores**: Usar `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)` para una inyección de dependencias limpia y restringida. Prohibido el uso de la anotación `@Component`; los beans deben inicializarse explícitamente desde archivos de configuración (`@Configuration`) ubicados en el mismo paquete (`package-private`).
- **Entidades de Persistencia**: Las entidades gestionadas por ORM (como JPA) son contenedores de datos. Usar `@Getter`, `@Setter`, `@NoArgsConstructor` y `@AllArgsConstructor`.
- **WebSockets/Real-time**: El adaptador web implementa un puerto de salida para que el núcleo notifique al exterior.

### VIII. Estrategias de Mapeo y Configuración
Evitar el "Mapeo Tumoroso".
- **Estrategias**: Two-Way Mapping (Dominio y Persistencia separados, ideal pureza), Full Mapping (Por cada caso de uso un modelo, ideal equipos grandes), u One-Way Mapping. No Mapping solo para trivialidades.
- **Visibilidad**: Package-Private para ocultar implementaciones. Solo Puertos deben ser públicos.
- **Configuración y Beans**: Ensamblar beans vía clases `@Configuration` manuales, ubicadas en las capas de servicios y adaptadores. Prohibido el uso de estereotipos (`@Service`, `@Component`) o el escaneo masivo de componentes en el núcleo.

### IX. Stack Tecnológico y Configuración
- **Backend**:
  - Lenguaje: Java 25.
  - Framework: Spring Boot 4.1.0.
  - Herramienta de Construcción: Uso obligatorio de Maven.
  - Generación de Código boilerplate: Uso obligatorio de Lombok (ej. `@RequiredArgsConstructor`, `@Getter`, `@Setter`) para mantener el código limpio y libre de boilerplate.
  - Configuración: Uso exclusivo de archivos `.properties` (no `.yml` ni `.yaml`) para la configuración del servicio.
  - Logging: Uso obligatorio de SLF4J para la creación de mensajes de información (`info`, `debug`, `error`) en la consola.
  - Documentación de API: Uso obligatorio de Swagger/OpenAPI para documentar todos los endpoints expuestos.
- **Frontend**:
  - Tecnologías: React con TypeScript.
  - UI/Iconos: Uso obligatorio de la librería `react-icons`.
  - Estilos: Uso obligatorio de TailwindCSS (v4) para toda la capa de estilos. Queda prohibido el uso de clases CSS personalizadas para layouts, a menos que Tailwind no pueda cubrir el caso de uso específico.
  - Arquitectura: Debe aplicar estrictamente la Arquitectura Hexagonal estructurada por features, replicando la filosofía del backend.
- **Base de Datos**:
  - Motor: Uso obligatorio de PostgreSQL.
  - Migraciones y versionado: Uso obligatorio de Liquibase. Los archivos de migración (changesets) deben usar formato SQL puro (`.sql`) obligatoriamente; queda prohibido el uso de formatos YAML, XML o JSON para definir esquemas o insertar datos.
- **Infraestructura y Contenedores**:
  - Docker: Uso obligatorio de Docker para contenerizar ("dockerizar") todas las herramientas y servicios usados en el proyecto (Backend, Frontend, Base de Datos, etc.).

### X. Documentación en Código
- **JavaDocs y JSDocs**: Uso obligatorio de anotaciones tipo JavaDoc (`/** ... */`) en Java y su equivalente JSDoc en TypeScript para describir TODOS los métodos, detallando su propósito general, casos de uso, parámetros, retornos y excepciones. Esta documentación debe priorizar el contexto de negocio y el *por qué* del método.
- **Documentación de Endpoints**: Todos los endpoints (controladores web) deben estar rigurosamente documentados con anotaciones de Swagger/OpenAPI (ej. `@Operation`, `@ApiResponse`), especificando claramente su propósito, parámetros requeridos, y todas las posibles respuestas (éxito y errores).

### XI. Manejo de Excepciones y Respuestas de Error
El manejo de errores debe ser uniforme y descriptivo hacia los clientes.
- **GlobalExceptionHandler**: Queda prohibido manejar excepciones de negocio directamente en los controladores. Se debe delegar a un manejador global (ej. con `@ControllerAdvice` y anotado con `@Slf4j` de Lombok).
- **Códigos Semánticos**: Cada excepción lanzada por el dominio o la seguridad debe traducirse a un estado HTTP semántico (ej. `400 Bad Request` para validaciones, `401 Unauthorized` para credenciales inválidas, `403 Forbidden` para usuarios inactivos).
- **Formato Estándar**: Las respuestas de error deben seguir una estructura consistente (ej. un `StandardErrorResponse` inyectado mediante Lombok `@Getter` y `@Setter`) que incluya timestamp, status, error, mensaje descriptivo y ruta.

## Mandamientos del Desarrollador Hexagonal
- Invertirás todas las dependencias hacia el núcleo de dominio.
- El Dominio no conocerá nada sobre persistencia, frameworks o infraestructura.
- Validarás la sintaxis en el Command mediante auto-validación en el constructor.
- Usarás constructores directos en lugar de Builders.
- Prohibirás el uso de `@Data` y `@Builder` en objetos de entrada e invariantes.
- Un Controlador implementará estrictamente un (1) único endpoint.
- Segregarás tus puertos (ISP) obligando a que cada Puerto tenga un único método.
- Un Servicio (Service) implementará un único Caso de Uso (UseCase).
- Mantendrás simetría de nombres entre Command/Query, UseCase y Service.
- Gestionarás las transacciones exclusivamente en la Capa de Aplicación.
- Mapearás tus entidades de dominio a entidades de persistencia.
- Ocultarás las implementaciones tras visibilidad package-private.
- Inyectarás dependencias en servicios y adaptadores con `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)`.
- Manejarás todas las excepciones de forma centralizada con un `GlobalExceptionHandler` y códigos HTTP semánticos.
- Documentarás el propósito y uso de todos los métodos usando anotaciones tipo JavaDoc/JSDoc.
- Solo tomarás atajos arquitectónicos si los registras formalmente como un ADR.

## Governance
Las directivas de esta constitución son la base de todos los desarrollos. Los atajos arquitectónicos requieren un Architectural Decision Record (ADR) formalmente aprobado.
Todas las Pull Requests deben validar el estricto cumplimiento de los Mandamientos.
Las modificaciones a esta constitución implicarán un análisis de impacto en todas las plantillas (Plan, Spec, Tasks).

**Version**: 1.13.0 | **Ratified**: 2026-08-03 | **Last Amended**: 2026-08-03
