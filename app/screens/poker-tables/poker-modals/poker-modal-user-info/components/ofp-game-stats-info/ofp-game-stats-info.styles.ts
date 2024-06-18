import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  ContentContainer: {
    backgroundColor: colors.modalBackgroundColor,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: Device.insetBottom ? Device.insetBottom : 16,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 12,
  } as ViewStyle,

  StatsHeader: {
    textAlign: 'left',
    color: colors.palette.white,
    fontSize: 20,
    fontFamily: fonts.semibold
  } as TextStyle,

  StatsImage: {
    width: 50,
    height: 50,
  },

  InfoContainer: {
    paddingVertical: 24,
  } as ViewStyle,

  InfoContainerSeparator: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.noteSeparatorColor
  } as ViewStyle,

  InfoHeader: {
    color: colors.noteHeadingTextColor,
    fontSize: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoMessage: {
    color: colors.noteTextColor,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginTop: 6,
  } as TextStyle,
})
