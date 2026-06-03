// RETO 2: Login con validaciones múltiples
function login(usuario: string, contrasena: string): boolean {
    const usuarioRegistrado = "admin2026";
    const contrasenaRegistrada = "claveSegura123";

    if (usuario.trim() === "") {
        throw new Error("El campo de usuario no puede estar vacío.");
    }
    if (contrasena.length < 6) {
        throw new Error("La contraseña debe tener una longitud mínima de 6 caracteres.");
    }
    if (usuario !== usuarioRegistrado || contrasena !== contrasenaRegistrada) {
        throw new Error("Credenciales inválidas. El usuario o la contraseña no coinciden.");
    }

    return true;
}

// Función auxiliar para testear el inicio de sesión de forma limpia
function probarLogin(user: string, pass: string): void {
    try {
        console.log(`🔑 Intentando acceso con Usuario: "${user}"`);
        login(user, pass);
        console.log("✅ ¡Acceso concedido! Bienvenido al sistema.");
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error(`❌ Denegado: ${error.message}`);
        }
    }
    console.log("------------------------------------------------");
}

console.log("=== CONTROLADOR DE AUTENTICACIÓN ===");
probarLogin("", "123");                    // Falla: Usuario vacío
probarLogin("admin2026", "123");           // Falla: Contraseña corta
probarLogin("errorUser", "encriptado999"); // Falla: No coincide
probarLogin("admin2026", "claveSegura123");// Éxito