import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Modal: {
    justifyContent: 'center',
  } as ViewStyle,

  Container: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.screenBackgroundColorLow,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  ErrorComponent: {
    height: 300,
  } as ViewStyle,

  ButtonWrapper: {
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    marginTop: 50,
    paddingHorizontal: 30,
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.redC6B
  } as ViewStyle,

  ButtonContainerSecondary: {
    marginLeft: 20,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04,
    flexDirection: 'row',
  } as ViewStyle,

  ButtonContainerRetrying: {
    marginLeft: 20,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.grey70,
    flexDirection: 'row',
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
    marginHorizontal: 10,
  } as TextStyle,
})
