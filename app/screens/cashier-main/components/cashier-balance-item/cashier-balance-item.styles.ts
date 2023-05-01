import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    padding: 16,
  } as ViewStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  Title: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginBottom: 4
  } as ViewStyle,

  TitleIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  } as ViewStyle,

  TitleText: {
    color: colors.cardViewPrimaryValueColor,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
  } as TextStyle,

  InfoIcon: {
    color: colors.toolTipTextColor
  } as ViewStyle,

  ActionButtonContainer: {
    width: 88,
  },

  ButtonContainer: {
    borderColor: colors.palette.lightblue,
    backgroundColor: colors.cardViewBackgroundColor,
    paddingVertical: 7.5,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center'
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.6
  } as ViewStyle,

  ValueText: {
    color: colors.customButtonTextColor,
    fontFamily: fonts.regular,
    fontSize: 20,
    marginRight: 5
  } as TextStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingVertical: 5,
    marginTop: 10,
    backgroundColor: isDark ? colors.palette.black212 : colors.palette.blueB2,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.redC5,
    borderRadius: 2
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyD4D,
  } as TextStyle,

  ExpiryText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.redC5,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.lightblue
  } as TextStyle,

  IconContainer: {
    marginRight: 10,
    color: colors.customButtonTextColor,
    marginLeft: -10
  }
})
