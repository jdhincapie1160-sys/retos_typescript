// Interface Vehiculo
interface Vehiculo {
  readonly placa: string;
  marca: string;
  modelo: string;
  año: number;
  kilometraje: number;
  disponible: boolean;
}

// Creación de 3 objetos de tipo Vehiculo
const auto1: Vehiculo = {
  placa: "ABC-123",
  marca: "Toyota",
  modelo: "Corolla",
  año: 2024,
  kilometraje: 0,
  disponible: true
};

const auto2: Vehiculo = {
  placa: "XYZ-789",
  marca: "Tesla",
  modelo: "Model 3",
  año: 2026,
  kilometraje: 1500,
  disponible: false
};

const auto3: Vehiculo = {
  placa: "MEX-456",
  marca: "Ford",
  modelo: "Ranger",
  año: 2022,
  kilometraje: 45000,
  disponible: true
};

// Función para mostrar los vehículos de forma elegante
function mostrarVehiculo(v: Vehiculo): void {
  console.log(`--- VEHÍCULO: ${v.placa} ---`);
  console.log(`Modelo: ${v.marca} ${v.modelo} (${v.año})`);
  console.log(`Kilometraje: ${v.kilometraje} km`);
  console.log(`Estado: ${v.disponible ? "✅ DISPONIBLE" : "❌ EN TALLER / ALQUILADO"}`);
  console.log("---------------------------\n");
}

console.log("=== LISTADO DE FLOTA ===");
mostrarVehiculo(auto1);
mostrarVehiculo(auto2);
mostrarVehiculo(auto3);