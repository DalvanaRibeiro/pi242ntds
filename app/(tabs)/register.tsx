import { useState } from 'react'
import { View, Text, Alert, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import CustomInput from '@/components/ui/Input'
import CustomButton from '@/components/ui/Button'
import { emailRegex, passwordRegex } from '../../utils/regex'
import { loginUser, registerUser } from '../../services/api'

export default function RegisterScreen() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleRegister() {
    // valida nome
    if (!name.trim()) {
      Alert.alert('Erro', 'Digite o nome.')
      return
    }

    // valida email com regex
    if (!emailRegex.test(email)) {
      Alert.alert('Erro', 'Digite um e-mail válido.')
      return
    }

    // valida senha com regex
    if (!passwordRegex.test(password)) {
      Alert.alert(
        'Erro',
        'A senha deve ter no mínimo 8 caracteres, com maiúscula, minúscula e número.'
      )
      return
    }

    try {
      const result = await registerUser({ name, email, password })

      if (result.error) {
        Alert.alert('Erro', result.error)
        return
      }

      Alert.alert('Sucesso', 'Usuário cadastrado com sucesso.')
      router.replace('/login')
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar.')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <CustomInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />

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
        title="Cadastrar"
        onPress={handleRegister}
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