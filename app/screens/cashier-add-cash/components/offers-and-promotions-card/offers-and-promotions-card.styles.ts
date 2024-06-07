import { fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  ButtonTextContainer: {
    marginLeft: 8,
    flex: 1
  },

  ArrowContainer: {
    width: 15,
    height: 20,
    justifyContent: 'center'
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.grey646,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

  SmallCardView: {
    marginTop: 40,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.black10
  } as ViewStyle,

  CouponAndOffersText: {
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
})
