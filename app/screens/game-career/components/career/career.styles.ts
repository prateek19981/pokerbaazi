import { HEADER_HEIGHT } from '@components'
import { fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { CAREER_TABS_HEIGHT } from '../../game-career.styles.ts'
import { CAREER_HEADER_HEIGHT } from '../header/header.styles.ts'

const LOADER_CONTAINER_HEIGHT = Device.screenHeight - HEADER_HEIGHT - CAREER_HEADER_HEIGHT - CAREER_TABS_HEIGHT

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 16
  } as ViewStyle,

  POYHomeTileContainer: {
    marginTop: 16,
    marginBottom: 0
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    height: LOADER_CONTAINER_HEIGHT
  } as ViewStyle,

  StatusIcon: {
    height: 26,
    width: 26
  } as ImageStyle,

  CardTitle: {
    marginTop: 4,
    fontSize: 10.5,
    color: colors.palette.grey92,
    fontFamily: fonts.medium
  } as TextStyle,

  CardQuantity: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  CardContentContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    width: (Device.screenWidth - 48) / 2,
    height: 74,
    flexDirection: 'row',
    borderRadius: 16,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingLeft: 9,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  CardTextContainer: {
    marginLeft: 5,
    alignItems: 'flex-start'
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16
  } as ViewStyle,

  ScoreContainer: {
    flex: 1,
    marginTop: 16,
    backgroundColor: colors.palette.blueF4,
    paddingVertical: 16
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16
  } as ViewStyle,

  ImageIcon: {
    width: 30,
    height: 30
  } as ImageStyle,

  ScoreTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginLeft: 7,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.blue04
  } as TextStyle,

  ScoreSubText: { fontSize: 12, fontFamily: fonts.medium },
  ClockContainer: { marginTop: 12, marginHorizontal: 16 },

  StatsContainer: {
    flex: 1,
    marginTop: 4,
    marginBottom: 16
  } as ViewStyle,

  ListContainer: {
  } as ViewStyle,

  FlashListContentContainer: {
    paddingTop: 16,
    paddingRight: 16
  } as ViewStyle,

  EmptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})
