import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginTop: 20,
  } as ViewStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between'
  } as ViewStyle,

  Title: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1
  } as ViewStyle,

  TitleIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  } as ViewStyle,

  TitleText: {
    flex: 1,
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
  } as TextStyle,

  InfoIcon: {
    width: 14,
    height: 14,
    marginRight: 11,
  } as ViewStyle,

  ActionButtonContainer: {
    width: 72,
  },

  DisabledButton: {
    opacity: 0.6
  } as ViewStyle,

  ValueText: {
    color: colors.cardViewPrimaryValueColor,
    fontFamily: fonts.regular,
    fontSize: 16,
    flex: 0.4,
    textAlign: 'right'
  } as TextStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingVertical: 5,
    marginTop: 17,
    backgroundColor: colors.palette.greyF1,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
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
})
