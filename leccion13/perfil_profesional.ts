// ============================================================================
// LECCIÓN 13 - RETO 2: PERFIL PROFESIONAL
// ============================================================================

type Perfil = {
    nombre: string;
    profesion: string;
    experiencia: number;
    habilidades: string[];
};

// Creación del perfil original [cite: 543]
const perfilMontalvo: Perfil = {
    nombre: "Montalvo",
    profesion: "Desarrollador de Software",
    experiencia: 2,
    habilidades: ["TypeScript", "Node.js", "JavaScript"]
};

// Clonación y sobreescritura usando el operador spread [cite: 543]
const perfilClonado: Perfil = {
    ...perfilMontalvo,
    nombre: "JuanDa",
    experiencia: 5
};

console.log("=== RETO 2: PERFILES ===");
console.log("Original:", perfilMontalvo);
console.log("Clonado y modificado:", perfilClonado);

// Imprimir las claves del objeto original [cite: 544]
console.log("\nClaves del objeto original:", Object.keys(perfilMontalvo));