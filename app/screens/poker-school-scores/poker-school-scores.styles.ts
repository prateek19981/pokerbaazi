import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  AbsoluteLoader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1
  } as ViewStyle,

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  ScoreContainer: {
    alignItems: 'center'
  } as ViewStyle,

  CrossIcon: {
    position: 'absolute',
    right: 10,
    top: -10
  } as ViewStyle,

  ScoreText: {
    color: colors.palette.white,
    fontSize: 20,
    fontWeight: '700',
    // lineHeight: 25,
    fontFamily: fonts.regular,
    textAlign: 'center',
    paddingBottom: 16
  } as TextStyle,

  ScoreValueContainer: {
    width: 146,
    height: 86,
    borderRadius: 300,
    backgroundColor: colors.palette.grayF1,
    borderWidth: 2,
    borderColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ScoreValue: {
    color: colors.palette.blue04,
    fontSize: 64,
    fontWeight: '700',
    fontFamily: fonts.regular,
  } as TextStyle,

  OutOfText: {
    paddingTop: 10,
    color: colors.palette.grey41,
    fontSize: 14,
    fontWeight: '400',
    fontFamily: fonts.regular,
  } as TextStyle,

  Divider: {
    marginHorizontal: 25,
    height: 1,
    backgroundColor: colors.palette.grey228,
    marginTop: 26
  } as ViewStyle,

  QuestionAnalysisText: {
    paddingTop: 20,
    paddingBottom: 28,
    color: colors.palette.grey41,
    fontSize: 12,
    fontWeight: '400',
    fontFamily: fonts.regular,
    // lineHeight: 24,
    textAlign: 'center'
  } as TextStyle,

  ScoreCardContainer: {
    flex: 1,
    marginHorizontal: 30,
  } as ViewStyle,

  ScoreCards: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ScoreCard: {
    width: 44,
    height: 44,
    borderRadius: 12,
    // marginRight: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    marginBottom: 20,
    borderColor: colors.palette.redEB5,
    borderWidth: 1,
  } as ViewStyle,

  QuestionScore: {
    color: colors.palette.white,
    fontSize: 20,
    fontWeight: '400',
    fontFamily: fonts.regular,
  } as TextStyle,

  ScoreDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  } as ViewStyle,

  ScoreDetails: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Bullet: {
    width: 8,
    height: 8,
    borderRadius: 4
  } as ViewStyle,

  ScoreDetailText: {
    color: colors.palette.blue2D,
    fontSize: 12,
    fontWeight: '400',
    fontFamily: fonts.regular,
    marginHorizontal: 4
  } as TextStyle,

  ScoreDetailsValue: {
    color: colors.palette.blue2D,
    fontSize: 18,
    fontWeight: '400',
    fontFamily: fonts.regular,
  } as TextStyle,

  Buttons: {
    marginTop: 50,
    flexDirection: 'row',
    marginHorizontal: 28,
    justifyContent: 'space-between',
    marginBottom: 20
  } as ViewStyle,

  NextButton: {
    height: 50,
    width: 150,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.blue2D,
    // marginRight: 20
  } as ViewStyle,

  NextButtonText: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    color: colors.palette.blue2D,
    fontSize: 16,
    lineHeight: 20
  } as TextStyle,

  ViewSolutionsButton: {
    height: 50,
    width: 150,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green6F,
  } as ViewStyle,

  ViewSolutionsButtonText: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    color: colors.palette.greyFE,
    fontSize: 16,
    lineHeight: 20
  } as TextStyle,

  PromotionalCard: {
    marginHorizontal: 17.5,
    marginTop: 24,
    marginBottom: 29
  } as ViewStyle,

  modalHeight: {
    height: Device.screenHeight * 0.1,
  },

  ContainerProgress: {
    height: 4,
    borderRadius: 20,
    backgroundColor: colors.palette.grayE4,
    marginBottom: 4,
    marginTop: 12,
  } as ViewStyle,

  Progress: {
    backgroundColor: colors.palette.blue06,
  } as ViewStyle,

  ScrollContainer: { paddingBottom: 20 },

  ScreenHeader: {
    backgroundColor: colors.palette.blue04,
    borderBottomColor: colors.palette.blue04,
    borderBottomWidth: 0,
  } as ViewStyle,
})
