import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  Avatar: {
    width: 40,
    height: 40,
    marginRight: 8
  },
  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  MainContainer: {
    paddingTop: 16,
    borderRadius: 16,
    elevation: 10,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black10,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  PaddingHorizontal16: {
    paddingHorizontal: 16
  },
  JustifyInBetween: {
    justifyContent: 'space-between'
  },
  UserNameText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  },
  StateText: {
    fontSize: 10,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grayBE
  },
  PointsContainer: {
    padding: 8,
    borderRadius: 8,
    flex: 1,
    backgroundColor: colors.palette.grey08,
    marginTop: 8
  },
  PointsHeader: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.greyD3D
  },
  PointsValue: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  ButtonTitleStyle: {
    marginTop: 2,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.white,
    textAlign: 'center'
  },
  ButtonStyle: {
    marginTop: 16,
    height: 40,
    width: Device.screenWidth - 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blue04,
    borderRadius: 8
  },
  MarginRight: {
    marginRight: 8
  },
  PointsIcon: {
    width: 32,
    height: 32,
    marginRight: 8
  },
  MessageContainer: {
    paddingVertical: 8,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12
  },
  MessageText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    textAlign: 'center'
  },
  InfoMessageText: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center'
  },
  InfoMessageContainer: {
    paddingVertical: 8,
    backgroundColor: colors.palette.yellowF729,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16
  },
  InTheMoneyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.greyE9E,
    borderWidth: 0.5,
    padding: 8,
    borderRadius: 12,
    marginTop: 28
  },
  ItmHeader: {
    position: 'absolute',
    top: -9,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4
  },
  ItmHeaderText: {
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center'
  },
  SparkleImage: {
    width: 12,
    height: 12,
    marginHorizontal: 4
  },
  CashAmount: {
    fontSize: 32,
    lineHeight: 48,
    textAlign: 'center',
    color: colors.palette.green0F,
    fontFamily: fonts.bold
  },
  CoinImageLeft: {
    position: 'absolute',
    top: 10,
    left: 16,
    width: 22,
    height: 22,
    transform: [{ rotate: '50deg' }]
  },
  CoinImageRight: {
    position: 'absolute',
    top: 15,
    right: 14,
    width: 22,
    height: 22
  },

  ThreeDaysView: {
    marginTop: 16,
    paddingVertical: 16,
    borderRadius: 16,
    borderColor: colors.palette.yellowFBD9,
    backgroundColor: colors.palette.white,
  },
  SubTitleStyle: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  },
  SubHelpTitleStyle: {
    marginLeft: 4,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.gre7A7
  },
  ComparisonRow: {
    marginTop: 12,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  HorizontalLine: {
    height: '100%',
    width: 1,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    marginRight: 16
  },
  ChangeContainer: {
    flex: 1,
  },
  ChangeHeader: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.grey646
  },
  ChangeValue: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212,
    fontFamily: fonts.bold
  },
}))
