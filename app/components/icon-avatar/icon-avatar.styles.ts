import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: 32,
    height: 32,
  } as ViewStyle,
  Avatar: {
    width: '100%',
    height: '100%',
  } as ImageStyle,
})

export const icons = {
  'avatar-1': require('./assets/avatar-1.png'),
  'avatar-2': require('./assets/avatar-2.png'),
  'avatar-3': require('./assets/avatar-3.png'),
  'avatar-4': require('./assets/avatar-4.png'),
  'avatar-5': require('./assets/avatar-5.png'),
  'avatar-6': require('./assets/avatar-6.png'),
  'avatar-7': require('./assets/avatar-7.png'),
  'avatar-8': require('./assets/avatar-8.png'),
}
