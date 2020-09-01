import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderBottomColor: colors.palette.black1A,
    borderBottomWidth: 1,
  },
  Content: {
    flex: 1,
  },
  Column: {
    flexDirection: 'row',
    // paddingLeft: 0,
    // flex: 1,
    justifyContent: 'center',
  },
  Buttons: {
    // flex: 1,
    height: 150,
    borderTopWidth: 1,
    borderTopColor: colors.palette.black
  },
  Button: {
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonContainer: {
    marginHorizontal: 4,
    marginVertical: 2
  },
  TableButtonTitle: {
    fontSize: 12,
  },
})
