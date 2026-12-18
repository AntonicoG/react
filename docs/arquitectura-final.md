# Arquitectura Final y Defensa Técnica — Módulo 3

## 1. Objetivo del proyecto
A lo largo de los tres módulos se ha diseñado una arquitectura estricta en TypeScript (tanto en capa de dominio/servicios como en interfaz de usuario con React) para minimizar los errores en tiempo de ejecución (*runtime*) trasladando las validaciones al momento de compilación (*compile-time*).

## 2. Impacto de TypeScript frente a JavaScript estándar

### Genéricos (`<T>`, `ApiClient`, `DataTable<T>`)
* **En JavaScript:** Un componente de tabla o una función de red recibiría objetos sin contrato (`props` o JSON genérico). Un error al escribir el nombre de una propiedad (por ejemplo, `col.clave = "nombr"` en lugar de `"nombre"`) produciría silenciosamente `undefined` en pantalla.
* **En TypeScript:** El uso de `DataTable<T>` junto con `keyof T` impide declarar columnas inexistentes y asegura que `obtenerRecurso<T>` devuelva exactamente el tipo de entidad esperada dentro de `RespuestaAPI<T>`, eliminando el uso de `any` y evitando duplicar código.

### Uniones Discriminadas (`EstadoMatricula`) y Análisis Exhaustivo (`never`)
* **En JavaScript:** Un estado suele representarse con un objeto lleno de propiedades opcionales y comprobaciones manuales (`if (estado.motivoSuspension) ...`). Si se añade un nuevo estado en el futuro, es muy fácil olvidar actualizar un `switch`, generando fallos silenciosos en producción.
* **En TypeScript:** La unión discriminada garantiza que los estados sean mutuamente excluyentes (una matrícula `FINALIZADA` no puede tener `motivoSuspension`). El helper `assertNever(valor: never)` en el `default` del `switch` obliga al compilador a detenerse si se añade un nuevo tipo y no se implementa su lógica en `generarReporte()`.

### Tipos de Utilidad (`Partial<T>`)
* **En JavaScript:** Al editar un formulario o una fila de tabla, se suele clonar un objeto incompleto y confiar en que el código de guardado maneje los campos que falten.
* **En TypeScript:** `Partial<T>` expresa explícitamente en el sistema de tipos que el borrador de edición puede contener solo un subconjunto de propiedades de la entidad. Esto obliga a gestionar posibles valores `undefined` antes de renderizar o guardar, previniendo errores del tipo `Cannot read properties of undefined`.

### Librerías externas tipadas (`date-fns`)
* Al usar `date-fns` con definiciones de tipos estrictas, la función `calcularDiferenciaDias(fechaInicio: Date, fechaFin: Date): number` impide pasar accidentalmente cadenas mal formateadas o números donde se espera un objeto `Date`, garantizando la integridad de los cálculos de calendario.
