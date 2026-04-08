import { View, Text, StyleSheet } from 'react-native'

type Props = {
  message: string
  type?: 'success' | 'error' | 'warning'
}

/*
  Esse componente cria um "balão" de mensagem.
  Ele muda a cor dependendo do tipo.
*/

export default function Toast({ message, type = 'success' }: Props) {
  const backgroundColor =
    type === 'success'
      ? '#22c55e'
      : type === 'error'
      ? '#ef4444'
      : '#f59e0b'

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.text}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    padding: 14,
    borderRadius: 12,
    elevation: 5,
  },
  text: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '600',
  },
})