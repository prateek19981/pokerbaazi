import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  DividerContainer: {
    overflow: 'hidden',
    height: 1,
    marginVertical: 16
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 0.8,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  ItemContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2
  },
  TopItemContainer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    padding: 16
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  EmptyGap: {
    width: 12
  },

  MarginLeft16: {
    marginLeft: 16
  },

  TicketContainer: {
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.orangeAA,
    flexDirection: 'row',
    alignItems: 'center'
  },

  CashbackContainer: {
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.greyD3D,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MoneyIconContainer: {
    backgroundColor: colors.palette.greenECF,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: Device.screenWidth > 360 ? 42 : 36,
    height: 42
  },

  TicketIconContainer: {
    backgroundColor: colors.palette.orange132,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: Device.screenWidth > 360 ? 42 : 36,
    height: 42
  },

  FireIcon: {
    width: 12,
    height: 14
  },

  InfoIcon: {
    width: 14,
    height: 14
  },

  ClockIcon: {
    width: 10,
    height: 10,
    marginRight: 4
  },

  IconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center'
  },

  CashMoneyIcon: {
    width: 20,
    height: 25
  },

  TicketPrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },

  TicketIcon: {
    width: 24,
    height: 24
  },

  TicketPrizeText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginLeft: 10
  },

  CashMoneyText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginLeft: 14
  },

  CashbackValueContainer: {
    paddingHorizontal: 8
  },

  CashbackText: {
    color: colors.palette.grey909,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginTop: 2
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },

  PlayText: {
    color: colors.palette.green0F,
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 16
  },

  WithdrawStreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16
  },

  NoWithdrawStreakText: {
    color: colors.palette.grey646,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginHorizontal: 4
  },

  CashbackValueText: {
    color: colors.palette.green0F,
    fontSize: 10,
    fontFamily: fonts.bold
  },

  TicketValueText: {
    color: colors.palette.orange15,
    fontSize: 14,
    fontFamily: fonts.bold
  },

  CashbackValue: {
    fontSize: Device.screenWidth > 360 ? 14 : 12,
    fontFamily: fonts.bold
  },

  EndTimeContainer: {
    marginVertical: 12,
    marginHorizontal: 16
  },
  ExpiredOnText: {
    color: colors.palette.gre7A7,
    fontSize: 10,
    fontFamily: fonts.medium
  },

  ExpiryTimeText: {
    fontFamily: fonts.bold
  },

  Flex1: {
    flex: 1
  }
})
