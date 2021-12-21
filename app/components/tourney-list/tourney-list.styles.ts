import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 0,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,
  Gradient: {
    height: 18,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,
  MainTourneyBannerWrapper: {
    paddingLeft: 16,
    marginTop: -25,
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    marginTop: 8,
    height: 25
  } as ViewStyle,

  ContentContainerStyle: {
    paddingVertical: 6,
  } as ViewStyle,

  EmptyListComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 1,
    left: 16,
    opacity: 0.9,
  },

  ContentValue: {
    paddingVertical: 5,
    paddingLeft: 45,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.tournamentSectionHeaderTextColor,
  } as TextStyle,
})
