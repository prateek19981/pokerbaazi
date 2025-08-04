import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  MainContainer: {
    elevation: 4,
    shadowColor: colors.palette.greyShadow,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.4,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.palette.grayF6,
    marginTop: -48,
    marginBottom: 16
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00,
    textAlign: 'center',
    marginBottom: 4
  } as TextStyle,

  SubTitle: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey313,
    textAlign: 'center'
  } as TextStyle,

  SubTitleMargin: {
    marginBottom: 28
  } as TextStyle,

  RankView: {
    paddingVertical: 16,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colors.palette.greyBDB,
    borderRadius: 12
  } as ViewStyle,

  RankDescRow: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    top: -9,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 5
  } as ViewStyle,

  RankDescText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey7C,
    marginHorizontal: 7,
    textAlign: 'center'
  } as TextStyle,

  RankText: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 36,
    color: colors.palette.green3F8
  } as TextStyle,

  TotalParticipantText: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.palette.green3F8
  } as TextStyle,

  DisclaimerText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey9D,
    marginTop: 10
  } as TextStyle
})
