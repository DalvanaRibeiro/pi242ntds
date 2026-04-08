/*
  Aqui guardamos expressões regulares para validar os campos.
  Isso deixa o código mais organizado.
*/

// valida email simples
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/*
  senha:
  - pelo menos 8 caracteres
  - uma letra maiúscula
  - uma letra minúscula
  - um número
*/
export const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/