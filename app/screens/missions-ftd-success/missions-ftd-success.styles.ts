import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: isDark ? colors.palette.black : colors.palette.grey4FF
  } as ViewStyle,
  Header: {
    backgroundColor: isDark ? colors.palette.black : colors.palette.white
  } as ViewStyle,
  TopContainer: {
    height: Device.screenHeight * 0.25,
    backgroundColor: isDark ? colors.palette.black : colors.palette.grey4FF,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  AmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  GreenTick: {
    height: 40,
    width: 40
  } as ViewStyle,
  Amount: {
    color: isDark ? colors.palette.white : colors.palette.black,
    fontSize: 40,
    fontFamily: fonts.medium
  } as TextStyle,
  CreditText: {
    color: isDark ? colors.palette.white : colors.palette.blue191,
  } as TextStyle,
  Background: {
    alignItems: 'center',
    paddingHorizontal: 20,
    height: Device.screenHeight * 0.66,
  } as ViewStyle,
  Heading: {
    fontSize: 20,
    color: isDark ? colors.palette.white : colors.palette.blue191,
    fontFamily: fonts.medium,
    marginBottom: 5
  } as TextStyle,
  BackToLobbyText: {
    fontSize: 14,
    color: colors.palette.blue68,
    marginTop: 30,
    textDecorationLine: 'underline'
  } as TextStyle,
  Button: {
    height: 48,
    borderRadius: 4,
    marginVertical: 25,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: Device.screenWidth - 110,
    backgroundColor: colors.palette.green22
  } as ViewStyle,
  ButtonText: {
    fontSize: 16,
    color: colors.palette.white,
  } as TextStyle,
  ArrowIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 10
  } as ViewStyle,
  Confetti: {
    height: 500,
    width: 500,
    position: 'absolute'
  }
})
