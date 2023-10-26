import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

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
    paddingTop: 0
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

})
