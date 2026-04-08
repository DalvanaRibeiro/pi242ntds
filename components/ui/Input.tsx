import { TextInput, StyleSheet, TextInputProps } from 'react-native'

/*
  Esse componente reaproveita o TextInput do React Native
  com um visual padronizado.
*/

export default function CustomInput(props: TextInputProps) {
  return <TextInput {...props} style={[styles.input, props.style]} />
}

const styles = StyleSheet.create({
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
})