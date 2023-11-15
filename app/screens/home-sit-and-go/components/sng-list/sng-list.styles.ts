import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'
import { FILTERS_CONTAINER_HEIGHT } from '../../../home-sit-and-go/home-sit-and-go.styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 0,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20,
    paddingTop: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    marginTop: 8,
    height: 30,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 8,
  } as ViewStyle,

  ContentIcon: {
    marginLeft: 16,
  },

  ContentValue: {
    marginLeft: 8,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.tournamentSectionHeaderTextColor,
  } as TextStyle,

  HeaderContainer: {
    paddingTop: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  FooterContainer: {
    marginTop: 16,
    marginBottom: 100,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FooterButton: {
    height: 44,
    width: 240,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.inverseBlackWhiteColor,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FooterText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle

})
