import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 0.45 * Device.tableWidth,
  } as ViewStyle,

  ButtonContainerStyle: {
    backgroundColor: colors.palette.yellow704,
    borderWidth: 1,
    borderColor: colors.palette.brown0F,
    width: 150,
    height: 40,
    marginHorizontal: 10,
    borderRadius: 8,
  } as ViewStyle,

  Image: {
    width: 0.45 * Device.tableWidth,
    height: 60,
    resizeMode: 'contain'
  } as ImageStyle,

  ButtonContent: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    top: 17,
  } as ViewStyle,

  CommonContent: {
    top: null,
  } as ViewStyle,

  Icon: {
    width: 20,
    height: 20,
    marginRight: 4,
    tintColor: colors.palette.white,
  } as ImageStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 4,
  } as TextStyle,

})
