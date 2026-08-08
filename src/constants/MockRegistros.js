export const mockRegistros = [
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `registro-apoyate-${i + 1}`,
    ci: `${10000000 + i}`,
    nombre: `Persona Apoyate ${i + 1}`,
    horaIngreso: `08:00`,
    horaSalida: `12:00`,
    fecha: `2026-08-01`,
    tipo: 'Apoyate en Mi'
  })),
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `registro-casos-${i + 1}`,
    ci: `${20000000 + i}`,
    nombre: `Persona Casos ${i + 1}`,
    horaIngreso: `14:00`,
    horaSalida: `18:00`,
    fecha: `2026-08-02`,
    tipo: 'Casos'
  }))
];
