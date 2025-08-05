const usuarios = [];

export function existeEmail(email) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase()));
    }, 500);
  });
}

export function registrarUsuario({ nombre, email, password }) {
  return new Promise((resolve) => {
    setTimeout(() => {
      usuarios.push({ nombre, email, password });
      resolve(true);
    }, 500);
  });
}

export function loginUsuario(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const usuario = usuarios.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      resolve(!!usuario);
    }, 500);
  });
}