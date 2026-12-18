import { useState } from "react";
import { DataTable, type ColumnaTabla } from "./components/DataTable";
import { calcularDiferenciaDias } from "./utils/date-utils";

// Definimos la interfaz de nuestra entidad
interface Estudiante {
  readonly id: string;
  nombre: string;
  email: string;
  estado: "ACTIVA" | "SUSPENDIDA" | "FINALIZADA";
}

// Datos iniciales para probar la tabla
const ESTUDIANTES_INICIALES: Estudiante[] = [
  { id: "EST-001", nombre: "Luz Baier", email: "maria.luz@universidad.edu", estado: "ACTIVA" },
  { id: "EST-002", nombre: "Carlos Ruiz", email: "carlos@universidad.edu", estado: "SUSPENDIDA" },
  { id: "EST-003", nombre: "Lucía Martín", email: "lucia@universidad.edu", estado: "FINALIZADA" },
];

// Definimos las columnas: si escribes una 'clave' que no exista en Estudiante, TypeScript te avisará
const COLUMNAS_ESTUDIANTE: ColumnaTabla<Estudiante>[] = [
  { clave: "id", titulo: "ID" },
  { clave: "nombre", titulo: "Nombre" },
  { clave: "email", titulo: "Correo" },
  { clave: "estado", titulo: "Estado" },
];

export default function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(ESTUDIANTES_INICIALES);

  // Probamos la utilidad de fechas con date-fns
  const fechaInicioCurso = new Date(2026, 8, 15); // 15 de septiembre de 2026 (los meses empiezan en 0)
  const fechaHoy = new Date();
  const diasTranscurridos = calcularDiferenciaDias(fechaInicioCurso, fechaHoy);

  // Actualiza la fila en el estado usando los datos parciales (Partial<Estudiante>) que devuelve la tabla
  const manejarGuardar = (id: string, datosEditados: Partial<Estudiante>) => {
    setEstudiantes((listaActual) =>
      listaActual.map((est) => (est.id === id ? { ...est, ...datosEditados } : est))
    );
  };

  return (
    <main style={{ maxWidth: "800px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Panel Universitario — Módulo 3</h1>
      <p>
        Días transcurridos desde el inicio de curso: <strong>{diasTranscurridos} días</strong>
      </p>

      {/* Usamos el componente genérico especificando que trabaja con 'Estudiante' */}
      <DataTable<Estudiante>
        datos={estudiantes}
        columnas={COLUMNAS_ESTUDIANTE}
        onGuardarEdicion={manejarGuardar}
      />
    </main>
  );
}
