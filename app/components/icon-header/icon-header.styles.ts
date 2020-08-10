import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: 20,
    height: 20,
  } as ViewStyle,
})

export const icons = {
  'back': require('./assets/back.svg').default,
  'more': require('./assets/more.svg').default,
  'notification': require('./assets/notification.svg').default,
  'question': require('./assets/question.svg').default,
  'wallet': require('./assets/wallet.svg').default,
}
