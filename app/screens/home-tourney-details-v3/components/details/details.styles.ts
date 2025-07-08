import { TOURNEY_DETAILS_DETAILS_PADDING } from '@constants'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ContentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
    paddingTop: TOURNEY_DETAILS_DETAILS_PADDING + 20
  } as ViewStyle,

  SatelliteToContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    marginTop: 16,
    borderRadius: BORDER_RADIUS,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  SatelliteTopContainer: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    height: 60,
    alignItems: 'center'
  } as ViewStyle,

  SatelliteBottomContainer: {
    backgroundColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderBottomRightRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SatelliteFooterContainer: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SatelliteFooterText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.grey909,
    textAlign: 'center'
  } as TextStyle,

  SatelliteBottomSeparator: {
    width: 1,
    height: '50%',
    backgroundColor: colors.palette.black05
  } as ViewStyle,

  SatelliteToNameContainer: {
    flex: 1,
    height: 36,
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  } as ViewStyle,

  SatelliteToImage: {
    width: 36,
    height: 36,
    marginRight: 12
  } as ImageStyle,

  LinkText: {
    fontSize: 14,
    flex: 1,
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  LinkTimeText: {
    fontSize: 12,
    flex: 1,
    color: colors.palette.grey909,
    fontFamily: fonts.medium
  } as TextStyle,

  ParentTournamentName: {
    fontFamily: fonts.semibold
  } as TextStyle,

  ParentTournamentTime: {
    fontFamily: fonts.semibold
  } as TextStyle,

  PauseDialogContainer: {
    backgroundColor: colors.palette.greyE9E,
    marginTop: 16,
    borderRadius: 16,
    borderCurve: 'circular',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyF2
  } as ViewStyle,

  PauseView: {
    flexDirection: 'row',
    padding: 12
  } as ViewStyle,

  PauseIcon: {
    height: 24,
    width: 24,
    marginRight: 12
  } as ImageStyle,

  PauseDescription: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey909
  } as TextStyle
})
