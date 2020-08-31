import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    // flex: 1,
    borderBottomColor: colors.palette.black1A,
    borderBottomWidth: 1,
  },
  Content: {
    flex: 1,
  },
  Column: {
    paddingLeft: 0,
  },
  Buttons: {
    flex: 0,
    height: 150,
  },
  Button: {
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonContainer: {
    margin: 4,
  },
  TableButtonTitle: {
    fontSize: 12,
  },
})
