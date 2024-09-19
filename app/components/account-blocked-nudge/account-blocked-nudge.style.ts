import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NudgeContainer: {
    bottom: 0,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.orangeFEF,
    borderColor: colors.palette.orangeFEF,
    width: 'auto',
    marginRight: 16
  } as ViewStyle,

  ViewButtonContainer: {
    paddingVertical: 4,
    borderRadius: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ViewText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 19,
    marginRight: 11
  } as TextStyle,
  WarningIcon: {
    width: 24,
    height: 24
  },
  RightContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Text: {
    marginLeft: 6,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  },
  InfoIcon: {
    padding: 6
  },
  MoreIcon: {
    paddingLeft: 11
  },
  HelpText: {
    fontSize: 14,
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    lineHeight: 17
  }
})
