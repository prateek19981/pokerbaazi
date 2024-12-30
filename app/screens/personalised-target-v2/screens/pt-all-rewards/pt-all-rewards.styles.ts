import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1
  },
  HeaderText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  HeaderContainer: {
    backgroundColor: colors.palette.blue67,
    paddingVertical: 16
  },
  CoinBalanceRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  CoinBalanceCard: {
    borderRadius: 8,
    borderWidth: Device.isAndroid ? 0.5 : 0.2,
    borderColor: colors.palette.blueD1,
    paddingHorizontal: 12,
    paddingVertical: 13,
    backgroundColor: colors.palette.blue177,
    flex: 1
  },
  CoinBalanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  SubText: {
    fontSize: 12,
    color: colors.palette.greyD3D,
    lineHeight: 15
  },
  TotalEarnedValue: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },
  CashMoneyIcon: {
    width: 18,
    height: 16,
    marginRight: 8
  },
  TicketsIcon: {
    width: 20,
    height: 20,
    marginRight: 8
  },
  CoinsIcon: {
    width: 24,
    height: 24,
    marginRight: 10
  },
  EmptyGap: {
    width: 16
  },
  InnerContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },
  ListFooter: {
    height: 44
  },
  EmptyView: {
    height: 100,
    width: 150
  },

  ErrorContainer: {
    flex: 1,
    paddingTop: 150,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100
  },

  ErrorInfo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    justifyContent: 'center'
  },

  ErrorDetail: {
    fontSize: 14,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'center'
  },
  Background: {
    width: 150,
    height: 150,
    position: 'absolute',
    overflow: 'visible',
    top: 0,
    right: 0
  },
  BadgeBackground: {
    zIndex: 10,
    bottom: 132 + Device.insetBottom / 2,
    borderColor: colors.palette.green4E,
    borderWidth: 1,
    position: 'absolute',
    right: 0,
    flexDirection: 'row',
    backgroundColor: colors.palette.green0F,
    borderBottomLeftRadius: 100,
    borderTopLeftRadius: 100,
    alignItems: 'center'
  },
  BadgeText: {
    fontSize: 10,
    lineHeight: 20,
    paddingVertical: 6,
    paddingLeft: 12,
    paddingRight: 4,
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  BadgeIcon: {
    width: 16,
    height: 16,
    marginRight: 12
  }
}))
