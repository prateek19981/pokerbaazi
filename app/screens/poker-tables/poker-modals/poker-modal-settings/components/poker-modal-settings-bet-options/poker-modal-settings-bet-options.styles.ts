import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    margin: 16 * Device.tableScale,
    padding: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    backgroundColor: colors.palette.blue836
  } as ViewStyle,

  HeaderText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 7
  } as TextStyle,

  PreFlopContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  BetOptionsContainer: {
    paddingTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  SliderHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white
  } as TextStyle,

  SliderButtonsContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ButtonContainerSel: {
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.palette.blue
  } as ViewStyle,

  ButtonContainerUnsel: {
    borderWidth: 0.5,
    borderColor: colors.palette.grayBE,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8
  } as ViewStyle,

  ButtonTextSel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ButtonTextUnsel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grayBE
  } as TextStyle,

  SliderContainer: {
    justifyContent: 'center',
    width: Device.screenWidth - 32,
    alignSelf: 'center'
  } as ViewStyle,

  BettingOptionsDisabledContainer: {
    backgroundColor: colors.palette.blackT90,
    position: 'absolute',
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16
  } as ViewStyle,

  BettingOptionsDisabledText: {
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle
})
