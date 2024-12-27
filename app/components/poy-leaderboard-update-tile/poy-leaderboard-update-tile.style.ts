import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  Avatar: {
    width: 56,
    height: 56,
    marginRight: 12
  },
  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  MainContainer: {
    paddingVertical: 16,
    paddingLeft: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    elevation: 10,
    shadowColor: colors.palette.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  JustifyInBetween: {
    justifyContent: 'space-between'
  },
  UserNameText: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.semibold
  },
  StateText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grey646
  },
  PointsContainer: {
    padding: 8,
    borderRadius: 12,
    flex: 1,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    marginTop: 16
  },
  PointsHeader: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.grey646
  },
  PointsValue: {
    fontSize: 14,
    lineHeight: 20,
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
    marginTop: 32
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
  RankIcon: {
    width: 32,
    height: 32,
    marginRight: 4
  },
  RankBackground: {
    paddingHorizontal: 4,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'visible'
  },
  RankChangeText: {
    fontSize: 16,
    fontFamily: fonts.bold
  },
  RankChangeSubText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
    paddingRight: 8
  },
  MarginRight16: {
    marginRight: 16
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
  }
}))
