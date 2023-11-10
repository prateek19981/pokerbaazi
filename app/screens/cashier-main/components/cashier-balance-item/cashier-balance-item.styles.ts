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
  } as ViewStyle,

  TitleIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  } as ViewStyle,

  TitleText: {
    color: isDark ? colors.palette.greyA6A : colors.palette.black212,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    marginRight: 5
  } as TextStyle,

  InfoIcon: {
    color: isDark ? colors.palette.greyA6A : colors.palette.gre7A7,

  } as ViewStyle,

  ActionButtonContainer: {
    width: 88,
  },

  ButtonContainer: {
    borderColor: isDark ? colors.palette.white : colors.palette.blue67,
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
    color: isDark ? colors.palette.greyF2 : colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24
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
    color: isDark ? colors.palette.white : colors.palette.blue04
  } as TextStyle,

  IconContainer: {
    color: colors.customButtonTextColor,
  },

  CardIconOffsetContainer: {
    marginRight: 10,
    marginLeft: -10,
    borderRadius: 8,
    backgroundColor: isDark ? colors.palette.grey1E : colors.palette.blueF4,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
})
