import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  SmallCardView: {
    marginBottom: 10,
    height: 66,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Row: {
    flexDirection: 'row'
  },

  ButtonTextContainer: {
    marginLeft: 10,
  },

  CardIconOffset: {
    marginLeft: 6,
    height: 24,
    width: 24
  },

  OtherGreyStaticText: {
    color: colors.palette.grey61,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  ArrowContainer: {
    width: 18,
    height: 24,
    justifyContent: 'center',
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.greyA2,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

})
