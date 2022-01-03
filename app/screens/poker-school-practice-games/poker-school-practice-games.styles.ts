import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
  } as ViewStyle,

  HeaderCenterContainer: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginLeft: -16,
  },

  HeaderAddCashButton: {
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  AmountText: {
    color: colors.palette.black
  } as TextStyle,
})
