import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import { colors, fonts } from "@theme"
import { Device } from "@baazi-games/rn-utils-device"

export const makeStyles = (isDark: boolean) => StyleSheet.create({
  ModalContainer: {
    backgroundColor: colors.palette.black60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    position: 'absolute',
    width: '100%',
    height: '100%'
  },
  ContentContainer: {
    width: '100%',
    height: 400,
    alignSelf: 'center',
    alignItems: 'center',
  },
  TopContainer: {
    position: 'absolute',
    alignItems: 'center',
    right: 0,
    bottom: 0,
    width: '95%',
    height: '95%'
  },
  BottomContainer: {
    width: '100%',
    paddingTop: 20,
    paddingBottom: 20,
    transform: [{ translateY: -60 }]
  },
  GstFreeContainer: {
    marginVertical: 24,
    width: '100%'
  } as ViewStyle,
  ContinueButtonContainer: {
    padding: 12,
    backgroundColor: colors.palette.white1A,
    borderWidth: 1,
    borderColor: colors.palette.white48,
    borderRadius: 8,
    marginHorizontal: 40,
    marginTop: 16,
    alignItems: 'center',
  } as ViewStyle,
  ContinueButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,
  Congratulations: {
    marginLeft: '-5%'
  },
  ConfettiStyle: {
    width: Device.screenWidth,
    alignSelf: 'center',
    height: 300,
    marginBottom: -100,
    marginRight: -10
  } as ViewStyle,
  CircularFlash: {
    width: Device.screenWidth,
    position: 'absolute',
    transform: [{ scale: 1.4 }]
  },
  PositionCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginLeft: '-5%',
    paddingTop: Device.isAndroid ? 60 : 70,
  },
  GstFreeSubText: {
    color: isDark ? colors.palette.white : colors.palette.black80,
    fontFamily: fonts.regular,
    marginBottom: 4,
  } as TextStyle,
  GstFreeText: {
    color: isDark ? colors.palette.white : colors.palette.blue04,
    fontSize: 20,
    fontFamily: fonts.semibold,
    marginHorizontal: 6
  } as TextStyle,
  GstFreeIcon: {
    transform: [{ rotate: '180deg' }]
  } as TextStyle,
  GstAmountContainer: {
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 24
  } as ViewStyle,
  GstAmountText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginHorizontal: 16
  } as TextStyle,
  SavingsContainer: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: colors.palette.gray13,
    alignSelf: 'center'
  },
  SavingsText: {
    // color: '#FCF409',
    fontSize: 20,
    fontFamily: fonts.semibold
  },
  GstAmountSubText: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginTop: 5
  } as TextStyle,
  GstNoteContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.palette.grey249,
    backgroundColor: colors.palette.black07 + '1A',
    marginTop: 12,
    marginHorizontal: 20,
    padding: 8,
    alignItems: 'center'
  } as ViewStyle,
  GstNoteText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,
  GstNoteSubText: {
    color: colors.palette.orange,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
})
