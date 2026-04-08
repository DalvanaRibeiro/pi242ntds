import { Stack } from 'expo-router'

/*
  Este arquivo controla a navegação do app.
  No Expo Router, cada arquivo dentro de /app vira uma rota automaticamente.
  O Stack funciona como uma pilha de telas.
*/

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Início', headerShown: false }}
      />
      <Stack.Screen
        name="login"
        options={{ title: 'Login' }}
      />
      <Stack.Screen
        name="register"
        options={{ title: 'Cadastro' }}
      />
      <Stack.Screen
        name="home"
        options={{ title: 'Home' }}
      />
    </Stack>
  )
}