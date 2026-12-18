import { useState } from "react";

// Interfaz genérica para definir cada columna de la tabla.
// 'keyof T' obliga a que 'clave' sea exactamente el nombre de una propiedad válida de T.
export interface ColumnaTabla<T> {
  clave: keyof T;
  titulo: string;
}

// Props que recibe el componente DataTable.
// 'T extends { id: string | number }' exige que cada objeto tenga un campo 'id'.
export interface DataTableProps<T extends { id: string | number }> {
  datos: T[];
  columnas: ColumnaTabla<T>[];
  // Callback opcional que se ejecuta al guardar los cambios de una fila editada
  onGuardarEdicion?: (id: T["id"], datosEditados: Partial<T>) => void;
}

// Componente genérico de React.
// Nota: En archivos .tsx se pone una coma '<T extends ...,>' para que no se confunda con una etiqueta HTML/JSX.
export function DataTable<T extends { id: string | number }>({
  datos,
  columnas,
  onGuardarEdicion,
}: DataTableProps<T>) {
  // Estado para saber qué ID de fila se está editando actualmente (o null si ninguna)
  const [idEnEdicion, setIdEnEdicion] = useState<T["id"] | null>(null);

  // Estado temporal de edición tipado con el tipo de utilidad Partial<T>.
  // Al usar Partial<T>, el usuario puede editar solo 1 campo sin tener que rellenar el resto aún.
  const [borradorEdicion, setBorradorEdicion] = useState<Partial<T>>({});

  // Inicia la edición de una fila guardando su ID y copiando sus valores actuales
  const iniciarEdicion = (fila: T) => {
    setIdEnEdicion(fila.id);
    setBorradorEdicion({ ...fila });
  };

  // Actualiza una sola propiedad dentro del estado temporal Partial<T>
  const manejarCambio = (clave: keyof T, nuevoValor: string) => {
    setBorradorEdicion((previo) => ({
      ...previo,
      [clave]: nuevoValor,
    }));
  };

  // Confirma la edición, notifica al componente padre y limpia el estado temporal
  const guardarCambios = () => {
    if (idEnEdicion !== null && onGuardarEdicion) {
      onGuardarEdicion(idEnEdicion, borradorEdicion);
    }
    setIdEnEdicion(null);
    setBorradorEdicion({});
  };

  // Cancela la edición sin guardar
  const cancelarEdicion = () => {
    setIdEnEdicion(null);
    setBorradorEdicion({});
  };

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
      <thead>
        <tr>
          {/* Renderizamos los encabezados de columna */}
          {columnas.map((col) => (
            <th
              key={String(col.clave)}
              style={{ borderBottom: "2px solid #444", textAlign: "left", padding: "8px" }}
            >
              {col.titulo}
            </th>
          ))}
          <th style={{ borderBottom: "2px solid #444", textAlign: "left", padding: "8px" }}>
            Acciones
          </th>
        </tr>
      </thead>
      <tbody>
        {/* Renderizamos cada fila de datos */}
        {datos.map((fila) => {
          const editandoEstaFila = idEnEdicion === fila.id;

          return (
            <tr key={fila.id} style={{ borderBottom: "1px solid #ddd" }}>
              {columnas.map((col) => {
                // Si la fila está en edición, leemos del borrador Partial<T>; si no, de la fila original
                const valorActual = editandoEstaFila
                  ? borradorEdicion[col.clave] ?? ""
                  : fila[col.clave];

                return (
                  <td key={String(col.clave)} style={{ padding: "8px" }}>
                    {editandoEstaFila && col.clave !== "id" ? (
                      <input
                        type="text"
                        value={String(valorActual)}
                        onChange={(e) => manejarCambio(col.clave, e.target.value)}
                      />
                    ) : (
                      String(valorActual)
                    )}
                  </td>
                );
              })}

              <td style={{ padding: "8px" }}>
                {editandoEstaFila ? (
                  <>
                    <button onClick={guardarCambios}>Guardar</button>{" "}
                    <button onClick={cancelarEdicion}>Cancelar</button>
                  </>
                ) : (
                  <button onClick={() => iniciarEdicion(fila)}>Editar</button>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
