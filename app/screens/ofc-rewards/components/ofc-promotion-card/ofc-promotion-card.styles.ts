import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { REWARD_STATUS } from '../../ofc-promotion-screen'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, status: string) => StyleSheet.create({
  Container: { flexDirection: 'row', marginStart: 20, } as ViewStyle,
  SubContainer: { flex: 1, marginVertical: 8, marginStart: 18 } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.grey06,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  } as ViewStyle,
  ContentSubContainer: { height: 100, flexDirection: 'row', paddingHorizontal: 12, justifyContent: 'space-between', paddingTop: 14, paddingBottom: 16 }as ViewStyle,
  EarnOverText: { marginVertical: 2, color: colors.palette.black00, fontSize: 14, fontFamily: status === REWARD_STATUS.UNLOCKED ? fonts.bold : fonts.medium, letterSpacing: 0.07 } as TextStyle,
  CashbackText: { color: colors.palette.grey8282, fontSize: 9, fontFamily: fonts.regular, letterSpacing: 0.045, marginTop: 2, } as TextStyle,
  AmountContainer: { flexDirection: 'row', alignContent: 'center', justifyContent: 'center' } as ViewStyle,
  NoteIcon: { width: 18, height: 18 } as ViewStyle,
  LockIcon: { width: 14, height: 14 } as ViewStyle,
  StarsIcon: { width: 10, height: 13 } as ViewStyle,
  UpgradedIcon: { width: 66, height: 62 } as ViewStyle,
  AmountText: {
    color: colors.palette.green0F,
    fontSize: 14,
    letterSpacing: 0.021,
    fontFamily: fonts.bold,
    marginStart: 4,
    lineHeight: Device.isAndroid ? 18 : 0,
  } as TextStyle,
  ButtonContainer: {
    marginTop: 8,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: 80,
    paddingVertical: 4,
    backgroundColor: status === REWARD_STATUS.LOCKED ? colors.palette.greyAD : colors.palette.green0F
  } as ViewStyle,
  RedeemText: { color: colors.palette.white, fontSize: 12, fontFamily: fonts.medium, letterSpacing: 0.06 } as TextStyle,
  HorizontalProgressBarContainer: { alignItems: 'center', flexDirection: 'row', width: 130, marginTop: 16 } as ViewStyle,
  HorizonatalProgressCommon: { flex: 1, height: 4, flexDirection: 'row', }as ViewStyle,
  FirstHorizontal: { marginEnd: 3 }as ViewStyle,
  LastHorizontal: {
    marginStart: 3,
    backgroundColor: colors.palette.grayBE
  } as ViewStyle,
  GreyBar: { backgroundColor: colors.palette.grayBE, flex: 1 } as ViewStyle,
  HorizontalProgressValue: { fontSize: 10, color: colors.palette.gre7A7, fontFamily: fonts.regular, marginStart: 4 } as TextStyle,
  BlurView: {
    width: '100%',
    height: '100%',
  }as ViewStyle,
  RevertedNormalView: {
    backgroundColor: colors.bottomTabNavigatorBackgroundColor,
    width: '100%',
    height: '100%',
    opacity: 0.85
  }as ViewStyle,
  BlurBackground: {
    position: 'absolute',
    height: '78%',
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    opacity: 1,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderLeftWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.grey06,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
  }as ViewStyle,
  BlurContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    backgroundColor: colors.palette.yellow9E6,
    borderBottomStartRadius: 8,
    borderBottomEndRadius: 8,
  } as ViewStyle,
  LevelText: { marginHorizontal: 4, fontSize: 10, paddingVertical: 5, fontFamily: fonts.bold, color: colors.palette.black212 } as TextStyle,
  UpgradedView: { position: 'absolute', alignSelf: 'center', top: 2 } as ViewStyle,
  BottomBorder: { borderTopLeftRadius: 2, borderBottomLeftRadius: 2 } as ViewStyle,
  RedeemContainer: { justifyContent: "center" } as ViewStyle,
  LastBar: { borderTopRightRadius: 2, borderBottomRightRadius: 2 } as ViewStyle,

})
