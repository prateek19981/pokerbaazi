import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NudgeContainer: {
    bottom: 0,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.orangeFEF,
    borderColor: colors.palette.orangeFEF,
    flexDirection: 'row',
    marginHorizontal: 16,
    paddingVertical: 12,
    paddingRight: 16,
    justifyContent: 'space-between',
    alignItems: 'center'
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
  Clock: {
    width: 44,
    height: 44,
    marginRight: 12
  },
  RightContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Text: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    marginBottom: 4
  },
  InfoIcon: {
    paddingHorizontal: 8,
    marginBottom: 4
  },
  ButtonContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    paddingHorizontal: 22.5,
    // paddingVertical: 8
    height: 36
  },
  ButtonTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },
  TimerText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.redF27,
    marginTop: 4
  },
  DisabledContainerStyle: {
    backgroundColor: colors.palette.greyE9E,
    borderRadius: 8,
    paddingHorizontal: 22.5,
    borderColor: colors.palette.greyE9E,
    // paddingVertical: 8
    height: 36
  },
  DisabledTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  }
})
