import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  TourneyContainer: {
    width: 280,
    marginTop: 13,
    marginLeft: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    padding: 8,
    justifyContent: 'space-around',
  } as ViewStyle,

  LastTourneyContainer: {
    marginRight: 16,
  } as ViewStyle,

  TourneyInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TourneyLogo: {
    width: 56,
    height: 56,
    borderRadius: 8,
  } as ImageStyle,

  TourneyInfo: {
    flex: 1,
    marginLeft: 8,
  } as ViewStyle,

  TourneyName: {
    textTransform: 'uppercase',
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black212,
  } as TextStyle,

  TourneyStartTime: {
    borderRadius: 4,
    backgroundColor: colors.palette.greyShadow,
    paddingVertical: 4,
    paddingHorizontal: 6,
    alignSelf: 'flex-start',
  } as ViewStyle,

  TourneyStartTimeText: {
    textTransform: 'uppercase',
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.black212,
  } as TextStyle,

  TourneyDivider: {
    height: 0.5,
    width: '100%',
    backgroundColor: colors.palette.black10,
    marginVertical: 8,
  } as ViewStyle,

  TourneyPrizeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  } as ViewStyle,

  TourneyBottomItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TourneyBottomItemLogo: {
    height: 16,
    width: 16,
    marginRight: 4,
  } as ImageStyle,

  TourneyBottomItemText: {
    color: colors.palette.black933,
    fontSize: 12,
    fontFamily: fonts.bold,
  } as TextStyle,

})
