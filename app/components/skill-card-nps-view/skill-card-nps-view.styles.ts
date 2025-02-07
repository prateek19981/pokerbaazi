import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FlipStatsContainer: {
    width: '100%',
    paddingBottom: 16
  } as ViewStyle,

  VersusStatItemsParentContainer: {
    backgroundColor: isDark ? colors.palette.blue1F2 : colors.palette.white,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingBottom: 8,
    overflow: 'hidden'
  } as ViewStyle,

  VersusStatItemContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 4
  } as ViewStyle,

  VersusValueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  VersusData: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.bold,
    color: isDark ? colors.palette.greyD3D : colors.palette.black212
  } as TextStyle,

  VersusDataPercent: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyD3D : colors.palette.black00
  } as TextStyle,

  VersusStatsLabelBackground: {
    paddingHorizontal: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  VersusStatsLabel: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.grayBE : colors.palette.black80
  } as TextStyle,

  VersusValueSelfContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  DividerContainer: {
    flexDirection: 'row',
    height: 1
  } as ViewStyle,

  DividerSelf: {
    flex: 1,
    backgroundColor: colors.palette.redD5312
  } as ViewStyle,

  DividerOpponent: {
    flex: 1,
    backgroundColor: colors.palette.redD5312
  } as ViewStyle,

  DividerSelfVersus: {
    flex: 1,
    backgroundColor: colors.palette.blue4AA16
  } as ViewStyle,

  DividerGap: {
    width: 12
  } as ViewStyle,

  ProgressContainer: {
    flexDirection: 'row',
    height: 4
  } as ViewStyle,

  ContainerProgressOpponent: {
    flex: 1,
    backgroundColor: colors.palette.redD5312,
    height: 4
  } as ViewStyle,

  ProgressOpponent: {
    height: 4,
    backgroundColor: colors.palette.redE1B
  } as ViewStyle,

  ContainerProgressSelf: {
    flex: 1,
    backgroundColor: colors.palette.blue4AA16,
    height: 4,
    alignItems: 'flex-end'
  } as ViewStyle,

  ContainerProgressOnlySelf: {
    alignItems: 'flex-start'
  } as ViewStyle,

  ProgressSelf: {
    height: 4,
    backgroundColor: colors.palette.blue4A
  } as ViewStyle,

  InfoIconReverseLabel: {
    marginLeft: 3,
    marginTop: 0.75
  } as ViewStyle,

  LastContainer: {
    height: 36,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 8
  } as ViewStyle,

  LastContainerText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 11,
    color: isDark ? colors.palette.gre7A7 : colors.palette.black212
  } as TextStyle,

  NPSNeverPlayedContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NPSDuringCurrentYear: {
    overflow: 'hidden',
    alignItems: 'center',
    width: '100%',
    height: 244,
    borderRadius: 16,
    resizeMode: 'contain'
  } as ImageStyle,

  NPSDuringCurrentYearLottie: {
    width: 110,
    height: 110,
    marginBottom: 8
  } as ImageStyle,

  NPSDuringCurrentYearTitle: {
    fontSize: 10,
    color: colors.palette.white,
    lineHeight: 16,
    fontFamily: fonts.medium,
    marginBottom: 4
  } as TextStyle,

  NPSDuringCurrentYearLiveNowTextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NPSDuringCurrentYearLeftArrow: {
    width: 66,
    height: 12
  } as ImageStyle,

  NPSDuringCurrentYearSubTitle: {
    fontSize: 10,
    color: colors.palette.grayBE,
    lineHeight: 16
  } as TextStyle,

  NPSDuringCurrentYearTournamentsButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 143,
    height: 24,
    borderRadius: 4,
    backgroundColor: colors.palette.black1010,
    marginTop: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.goldEBD
  } as ViewStyle,

  NPSDuringCurrentYearTournamentText: {
    color: colors.palette.goldEBD,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  NPSDuringCurrentYearLiveText: {
    marginHorizontal: 6,
    fontSize: 28,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  NPSNeverPlayedInnerContainer: {
    width: '100%',
    backgroundColor: isDark ? colors.palette.blue1F2 : colors.palette.white,
    borderRadius: 16,
    paddingBottom: 16,
    paddingTop: 12,
    overflow: 'hidden',
    paddingHorizontal: 16
  } as ViewStyle,

  MissedInfoContainer: {
    justifyContent: 'center',
    height: 32,
    backgroundColor: colors.palette.yellowF712,
    borderRadius: 8,
    marginTop: 4,
    marginBottom: 12
  } as ViewStyle,

  MissedInfoImage: {
    position: 'absolute',
    top: -8,
    left: 25,
    width: 49,
    height: 40
  } as ImageStyle,

  MissedInfoTextContainer: {
    marginLeft: 85
  } as ViewStyle,

  MissedInfoText: {
    textAlign: 'left',
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.black3232
  } as TextStyle,

  MissedInfoSubTitleText: {
    textAlign: 'left',
    fontFamily: fonts.semibold,
    fontSize: 8,
    lineHeight: 10,
    color: colors.palette.gre7A7
  } as TextStyle,

  InActiveUserContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4
  } as ViewStyle,

  InActiveUserContentContainer: {
    flex: 1,
    height: 48,
    marginRight: 8,
    borderWidth: 0.5,
    borderRadius: 8,
    padding: 8,
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  InActiveUserContentValue: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212
  } as ViewStyle,

  InActiveUserContentLabel: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.black80
  } as ViewStyle,

  InActiveUserContentContainerMR: {
    marginRight: 0
  } as ViewStyle,

  NPSMedalLogoContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  NPSGradientIcon: {
    marginTop: 10,
    width: 33,
    height: 24
  } as ImageStyle,

  NPSMedalsIcon: {
    width: 72,
    height: 65,
    marginHorizontal: 9
  } as ImageStyle,

  NPSYearGradientIcon: {
    marginTop: 10,
    width: 41,
    height: 24
  } as ImageStyle,

  NPSTimerContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NPSTimerContainerBG: {
    width: 132,
    height: 24
  } as ImageStyle,

  NPSTimerText: {
    position: 'absolute',
    top: -4,
    left: 35,
    fontSize: 8,
    color: colors.palette.grey909,
    textTransform: 'uppercase',
  } as TextStyle,

  NPSTimer: {
    height: 24,
    width: 132,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 8,
    color: colors.palette.grey909
  } as TextStyle,

  NPSLiveContainer: {
    alignItems: 'center'
  } as ViewStyle,

  NPSLiveInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NPSLiveArrow: {
    width: 24,
    height: 1
  } as ImageStyle,

  NPSLiveText: {
    lineHeight: 12,
    marginHorizontal: 5,
    color: colors.palette.gre7A7,
    fontSize: 10,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase'
  } as TextStyle,

  NPSDataUpdateInfo: {
    color: colors.palette.gre7A7,
    fontSize: 10
  } as TextStyle,

  NPSTournamentButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 200,
    height: 40,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: colors.palette.blue04,
    marginTop: 12
  } as ViewStyle,

  NPSTournamentButtonLabel: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle,

  StatsDownloading: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999
  } as ViewStyle,

  StatsDownloadingInner: {
    flex: 1,
    width: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.blue1F2 : colors.palette.white
  } as ViewStyle,
})
