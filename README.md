# CircuLab: Biblioteca de las Cosas en la UAB
**Grupo:** 5  
**Enfoque:** UAB (Campus UAB)  
**Tema:** Residuos / Economía Circular / Consumo Colaborativo  

## 1. Objetivos y Finalidades del Proyecto
El objetivo principal de **CircuLab** es reducir el consumo innecesario y la generación de residuos en el Campus de la UAB mediante la creación de una "Biblioteca de las Cosas". Se trata de un servicio de préstamo de objetos de uso esporádico (herramientas, material electrónico, material de acampada, juegos, etc.) para la comunidad universitaria (estudiantes, PDI y PAS).

Las finalidades específicas son:
* Fomentar la economía circular y la reutilización dentro del campus.
* Reducir la huella ecológica y el gasto económico de los estudiantes.
* Crear una plataforma digital centralizada (web/app) para gestionar el catálogo y las reservas de forma sencilla.

## 2. Criterios Mínimos de Éxito
Para considerar el proyecto exitoso en su fase final, se establecen los siguientes entregables mínimos:
* **Plataforma Web/App funcional:** Donde los usuarios puedan registrarse con su correo UAB, ver el catálogo de objetos disponibles, comprobar la disponibilidad y realizar reservas.
* **Prototipo físico / Sistema de gestión:** Un modelo operativo o piloto de cómo funcionaría el punto físico de recogida y devolución en el campus (incluyendo el sistema de inventario y control de estado de los objetos).
* **Documentación técnica y de usuario:** Manuales de uso y despliegue del proyecto en GitHub.

## 3. Gestión de Roles del Equipo
Para asegurar una correcta organización, las responsabilidades se dividen de la siguiente manera:
* **Mireia** - *Gestión de Proyecto y Diseño (UX/UI):* Encargado del tablero Kanban, diagramas de Gantt y diseño de la interfaz de usuario de la plataforma.
* **Miriam** - *Desarrollo Front-end:* Implementación de las vistas de la página web y conexión con el sistema de catálogo.
* **Aina** - *Desarrollo Back-end y Base de Datos:* Creación de la lógica del servidor, gestión de usuarios UAB y sistema de reservas.

## 4. Cronograma (Gantt, PERT y Ruta Crítica)
### Diagrama de Gantt (Planificación de 9 semanas)

| Actividad | Predecesoras | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A. Análisis y catálogo inicial** | — | ⬜ | ⬜ | | | | | | | |
| **B. Reglamento y gobernanza** | — | ⬜ | ⬜ | | | | | | | |
| **C. Desarrollo App en AppSheet** | A, B | | | ⬜ | ⬜ | | | | | |
| **E. Acondicionamiento y QR** | A | | | ⬜ | ⬜ | | | | | |
| **D. Dashboard y pruebas UX** | C | | | | | ⬜ | | | | |
| **F. Alta y verificación inventario** | C, E | | | | | ⬜ | | | | |
| **G. Campaña comunicación UAB** | B, F | | | | | | ⬜ | | | |
| **H. Operación piloto y talleres** | D, F, G | | | | | | | ⬜ | ⬜ | |
| **I. Evaluación y cierre** | H | | | | | | | | | ⬜ |

### Análisis PERT y Ruta Crítica

Para determinar la duración mínima del proyecto y gestionar los posibles desajustes de los plazos, hemos aplicado la metodología **PERT** (estimando escenarios optimista $t_o$, más probable $t_m$ y pesimista $t_p$ mediante $t_e = \frac{t_o + 4t_m + t_p}{6}$) junto con el método de la **Ruta Crítica (CPM)**:

* **Duración total esperada:** **9 semanas**.
* **Ruta Crítica principal:** $A \rightarrow C \rightarrow F \rightarrow G \rightarrow H \rightarrow I$ ($2 + 2 + 1 + 1 + 2 + 1 = \mathbf{9\text{ semanas}}$). Cualquier retraso en estas actividades (o en sus paralelas **B** y **E**, que comparten idéntica duración) hace que la fecha de cierre del proyecto no sea la esperada.
* **Holgura del proyecto:** La actividad **D** (Dashboard y pruebas UX) dispone de 1 semana de holgura (finaliza en S5, mientras que **H** no comienza hasta S7 tras concluir la campaña **G** en S6), lo que permite absorber posibles ajustes técnicos sin comprometer la operación piloto.
* **Análisis probabilístico PERT:** Considerando la varianza de las tareas con mayor incertidumbre externa (**B** por trámites institucionales y **E** por tiempos de suministro), la probabilidad de completar el lanzamiento y la evaluación piloto en un máximo de 10 semanas es $ P(T \le 10) \approx 89\%$.
