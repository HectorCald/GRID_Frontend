export const mockPersonas = [
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `apoyate-${i + 1}`,
    ci: `${10000000 + i}`,
    nombre: `Persona Apoyate ${i + 1}`,
    genero: i % 2 === 0 ? 'Masculino' : 'Femenino',
    tipo: 'Apoyate en Mi',
    detalles: `Detalles de prueba para Apoyate en Mi ${i + 1}`
  })),
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `casos-${i + 1}`,
    ci: `${20000000 + i}`,
    nombre: `Persona Casos ${i + 1}`,
    genero: i % 2 === 0 ? 'Femenino' : 'Masculino',
    tipo: 'Casos',
    detalles: `Detalles de prueba para Casos ${i + 1}`
  }))
];
