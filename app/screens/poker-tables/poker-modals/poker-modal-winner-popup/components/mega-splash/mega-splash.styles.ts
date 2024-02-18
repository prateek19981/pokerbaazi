import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle, Platform } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../../poker-tables/poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  MegaSplashPopupContainer: {
    width: Device.tableWidth,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    bottom: -(Device.isIOS ? 122 : 117) * Device.tableScale,
    // backgroundColor: 'rgba(256,0,0,0.1)'
  } as ViewStyle,

  MegaSplashPotAmountContainer: {
    paddingVertical: 8 * Device.tableScale,
    paddingHorizontal: 16 * Device.tableScale,
    backgroundColor: colors.palette.black211,
    borderRadius: 40,
    shadowColor: colors.palette.yellowE5D,
    ...Platform.select({
      ios: {
        shadowOpacity: 0.3,
        shadowOffset: {
          width: 0,
          height: 2,
        },
      },
      android: {
        elevation: 3,
      }
    })
  } as ViewStyle,

  MegaSplashPotAmount: {
    fontSize: 24 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.orangeE9C,
  } as TextStyle,

  MegaSplashWinningsContainer: {
    width: 0.8 * Device.tableWidth,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10 * Device.tableScale,
    marginBottom: 14 * Device.tableScale,
  } as ViewStyle,

  MegaSplashAmount: {
    fontSize: 16 * Device.tableScale,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

  MegaSplashAmountText: {
    fontSize: 12 * Device.tableScale,
    lineHeight: 17,
    color: colors.palette.greyA6A,
    fontFamily: fonts.regular,
  } as TextStyle,

  SplashAmount: {
    color: colors.palette.yellowF7,
  } as TextStyle,

  MegaSplashWinnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 0.8 * Device.tableWidth,
    overflow: 'scroll',
  } as ViewStyle,

  MegaSplashWinnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  } as ViewStyle,

  AvatarImage: {
    width: 24 * Device.tableScale,
    height: 24 * Device.tableScale,
    borderRadius: 12 * Device.tableScale,
    backgroundColor: colors.palette.whiteDF
  } as ImageStyle,

  MegaSplashWinner: {
    color: colors.palette.redAE6,
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    marginLeft: 6 * Device.tableScale,
  } as TextStyle,

})
