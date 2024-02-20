import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: colors.palette.grey626 + 99
  },
  ModalContainer: {
    width: '85%',
    alignSelf: 'center',
    borderRadius: 16
  },
  AvatarLottie: {
    height: 160,
    width: 160,
    position: 'absolute',
    top: 10,
    zIndex: 1,
    alignSelf: 'center'
  },
  AvatarContainer: {
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    zIndex: 1
  },
  AvatarImage: {
    width: 50,
    height: 50,
    position: 'absolute',
    zIndex: 10
  },
  CongratulationContainer: {
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: colors.palette.yellowC53,
    marginHorizontal: 60,
    padding: 10,
    alignSelf: 'center',
    marginVertical: 15
  },
  WalletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginHorizontal: 2
  },
  WalletChildContainer: {
    alignItems: 'center',
    marginHorizontal: 20
  },
  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    marginRight: 10,
  },
  PrizeText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.greyBDB,
    paddingVertical: 2,
    paddingHorizontal: 5,
  } as TextStyle,
  PrizeMoney: {
    fontFamily: fonts.bold,
    fontSize: 20,
    paddingVertical: 2,
  } as TextStyle,
  RankText: {
    fontFamily: fonts.bold,
    fontSize: 24,
    paddingVertical: 2,
  } as TextStyle,
  durationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 10,
    marginBottom: 5,
    backgroundColor: colors.palette.yellow36C + 36,
    borderColor: colors.palette.yellow36C,
    borderWidth: 1,
    paddingVertical: 2,
  } as ViewStyle,
  WinningAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 10,
    marginBottom: 5,
    backgroundColor: colors.palette.greenF6C + 36,
    borderColor: colors.palette.greenF6C,
    borderWidth: 1,
    paddingVertical: 2
  } as ViewStyle,
  durationText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.text,
    paddingLeft: 5
  } as TextStyle,
  CoinsWinningText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.greyA6A
  } as TextStyle,
  FlexDirection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingHorizontal: 25
  },
  MotivationText: {
    fontFamily: fonts.regular,
    color: colors.text,
    marginHorizontal: 10
  },
  PaginationActiveDot: {
    backgroundColor: colors.background,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  },
  PaginationInActiveDot: {
    backgroundColor: colors.palette.grey71,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  },
  PaginationContainer: {
    height: 50,
    width: 50,
    flexDirection: 'row'
  } as ViewStyle,
  DividerTriangle: {
    width: 60,
    borderTopWidth: 15,
    borderLeftWidth: 30,
    borderLeftColor: colors.transparent,
    borderRightColor: colors.transparent,
    borderRightWidth: 30,
    position: 'absolute',
    bottom: -15
  },
  RankContainer: {
    height: 100,
    width: 60,
    marginTop: -50,
    justifyContent: 'flex-end',
    alignItems: 'center',
    transform: [{ translateX: -20 }]
  },
  HeaderCross: {
    position: 'absolute',
    right: 0,
    top: 0,
    padding: 10,
  },
  VipBackdrop: {
    position: 'absolute'
  }
})
