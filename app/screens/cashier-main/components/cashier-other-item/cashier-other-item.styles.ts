import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  SmallCardView: {
    marginBottom: 10,
    height: 66,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  Row: {
    flexDirection: 'row'
  },

  ButtonTextContainer: {
    marginLeft: 10,
  },

  CardIconOffsetContainer: {
    marginLeft: 6,
  } as ViewStyle,

  CardIconOffset: {
    height: 24,
    width: 24
  },

  OtherGreyStaticText: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.cardViewSecondaryLabelColor,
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
    borderColor: colors.cardViewArrowColor,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

  TimerText: { color: 'red' }

})
