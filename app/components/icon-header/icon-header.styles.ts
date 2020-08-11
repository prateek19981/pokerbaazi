import { StyleSheet, ViewStyle } from 'react-native'
import back from './assets/back.svg'
import more from './assets/more.svg'
import notification from './assets/notification.svg'
import question from './assets/question.svg'
import wallet from './assets/wallet.svg'

export const styles = StyleSheet.create({
  Container: {
    width: 20,
    height: 20,
  } as ViewStyle,
})

export const icons = {
  back,
  more,
  notification,
  question,
  wallet,
}
