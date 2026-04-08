import { View, Text, StyleSheet, Image } from 'react-native'
import { router } from 'expo-router'
import CustomButton from '@/components/ui/Button'

/*
  Essa é a primeira tela do app.
  Ela mostra uma imagem e dois botões:
  - Ir para Login
  - Ir para Cadastro
*/

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/login.png')}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>Projeto React Native 2026</Text>
      <Text style={styles.subtitle}>
        Exemplo profissional com Expo Router
      </Text>

      <CustomButton
        title="Ir para Login"
        onPress={() => router.push('/login')}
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
    backgroundColor: '#f7f8fa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
})