import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    paddingHorizontal: 16,
    paddingTop: 6
  } as ViewStyle,

  HeaderText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 7,
  } as TextStyle,

  PreFlopContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  BetOptionsContainer: {
    paddingTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  SliderHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  SliderButtonsContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ButtonContainer: {
    borderWidth: 0.5,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderColor: colors.palette.blue,
  } as ViewStyle,

  SelectedButtonContainer: {
    borderWidth: 0.5,
    borderColor: colors.palette.grey,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.greyBDB,
  } as TextStyle,

  SliderContainer: {
    justifyContent: 'center',
    width: Device.screenWidth,
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey152,
    marginBottom: 12,
  } as ViewStyle,

  BettingOptionsDisabledContainer: {
    backgroundColor: colors.palette.black75,
    position: 'absolute',
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BettingOptionsDisabledText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,
})
