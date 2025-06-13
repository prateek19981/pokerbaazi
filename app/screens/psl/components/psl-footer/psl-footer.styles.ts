import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
const PADDING_BOTTOM_INSET = Device.insetBottom ? Device.insetBottom : 16
export const styles = StyleSheet.create({
  KycWrap: {
    width: '100%',
    height: 80,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    paddingBottom: Device.insetBottom,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 10
  } as ViewStyle,

  KycBtn: {
    height: 40,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    width: '100%',
    alignSelf: 'center'
  } as ViewStyle,

  KycText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white
  } as TextStyle,

  QualifierRankContainer: {
    paddingBottom: PADDING_BOTTOM_INSET,
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QualifierRankInfoWrap: {
    gap: 4
  } as ViewStyle,

  QualifierRankTextWrap: {
    flexDirection: 'row',
    gap: 1,
    alignItems: 'center'
  } as ViewStyle,

  RankPreText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  QualifierLBFooterText: {
    color: colors.palette.white,
    marginTop: 6,
    marginLeft: 4,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    width: '100%',
    textAlign: 'center'
  } as TextStyle,

  RankText: {
    color: colors.palette.yellow71,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  RankInfoText: {
    color: colors.palette.greyDA,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  RankArrow: {
    color: colors.palette.white
  } as TextStyle,

  LeaderBoardContainer: {
    flexDirection: 'row',
    paddingBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    alignItems: 'center',
    borderRadius: 12
  } as ViewStyle,

  LeaderBoardRankWrap: {
    flex: 0.6,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  LeaderBoardBoldText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

  LeaderBoardNameText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

  LeaderBoardNameWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: 10
  } as ViewStyle,

  LeaderBoardPointsWrap: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  LeaderBoardFooterContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  LeaderBoardInfoWrap: {
    borderRadius: 8,
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
    backgroundColor: colors.palette.blue04,
    marginBottom: -20,
    marginHorizontal: 16
  } as ViewStyle,

  LeaderBoardInfoText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.greyF2,
    paddingTop: 8,
    paddingBottom: 30,
    textAlign: 'center'
  } as TextStyle,

  GradientContainer: {
    borderRadius: 8,
    marginBottom: Device.insetBottom > 28 ? Device.insetBottom : 28,
    marginHorizontal: 16
  }
})