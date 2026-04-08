import { useState } from 'react'
import { View, Text, Alert, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import CustomInput from '@/components/ui/Input'
import CustomButton from '@/components/ui/Button'
import { emailRegex } from '../../utils/regex'
import { loginUser } from '../../services/api'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    if (!emailRegex.test(email)) {
      Alert.alert('Erro', 'Digite um e-mail válido.')
      return
    }

    if (!password.trim()) {
      Alert.alert('Erro', 'Digite a senha.')
      return
    }

    try {
      const result = await loginUser({ email, password })

      if (result.error) {
        Alert.alert('Erro', result.error)
        return
      }

      Alert.alert('Sucesso', `Bem-vindo, ${result.user.name}!`)
      router.replace('/home')
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível fazer login.')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <CustomInput
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <CustomInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title="Entrar"
        onPress={handleLogin}
      />

      <CustomButton
        title="Ir para Cadastro"
        onPress={() => router.push('/register')}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f7f8fa',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
})