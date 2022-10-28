import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.greyEDF,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
  } as ViewStyle,

  CardTopContainer: {
    flex: 1,
    height: 106,
    backgroundColor: colors.cardViewBackgroundColor,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flexDirection: 'row'
  } as ViewStyle,

  CardTopLeftContainer: {
    width: 66,
    alignItems: 'center',
    paddingTop: 16,
  } as ViewStyle,

  TournamentImage: {
    width: 54,
    height: 54,
  } as ImageStyle,

  CardTopRightContainer: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 8,
    paddingTop: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  TournamentNameContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  TournamentNameText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  TournamentInfoContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  TournamentPrizeContainer: {
    flexDirection: 'row',
    width: '40%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  TournamentPrizeText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.greyE3B,
  } as TextStyle,

  TournamentPrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  } as ImageStyle,

  PrizeTicketIcon: {
    width: 16,
    height: 16,
    marginLeft: 4,
    marginBottom: 2,
  } as ImageStyle,

  TournamentPlayersContainer: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  TournamentPlayersIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  } as ImageStyle,

  TournamentPlayersText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  TournamentEntryContainer: {
    flexDirection: 'row',
    width: '30%',
    paddingRight: 16,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  TournamentEntryIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  } as ImageStyle,

  TournamentEntryText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  TournamentEntryTicketText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  TournamentTimeStatusContainer: {
    height: 30,
    justifyContent: 'center',
    paddingRight: 12,
  } as ViewStyle,

  TournamentTimeStatusView: {
    height: 30,
    borderRadius: 6,
    borderWidth: 1,
    justifyContent: 'center',
    alignContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  TournamentTimeView: {
    flex: 1,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 8,
  } as ViewStyle,

  TournamentDateText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    fontSize: 12,
    marginRight: 6,
  } as TextStyle,

  TournamentTimeText: {
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
  } as TextStyle,

  TournamentStatusView: {
    width: 96,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TournamentStatusText: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginRight: 4,
  } as TextStyle,

  TournamentStatusArrow: {
    borderColor: colors.palette.white,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
    height: 8,
    width: 8,
    fontFamily: fonts.regular,
  } as TextStyle,

  CardBottomContainer: {
    height: 24,
  } as ViewStyle,

})
