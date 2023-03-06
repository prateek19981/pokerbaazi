import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  },
  AvatarContainer: {
    alignItems: 'center'
  },
  CongratulationContainer: {
    alignItems: 'center',
    borderBottomWidth: 2,
    marginHorizontal: 100,
    padding: 10
  },
  WalletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 15,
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
  durationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 5,
    height: 18
  } as ViewStyle,
  durationText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.black,
  } as TextStyle,
})
