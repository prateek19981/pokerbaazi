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

  FooterButton: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.greyC1C1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    height: 40,
    marginTop: 12,
    marginBottom: (25 + Device.insetBottom / 2) + 50,
    paddingHorizontal: 20,
  } as ViewStyle,

  FooterText: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold,
    fontSize: 12,
  } as TextStyle

})
