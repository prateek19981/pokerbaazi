import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SmallCardView: {
    marginBottom: 10,
    height: 72,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginHorizontal: 15,
    flexDirection: 'row',
    // justifyContent: 'space-between',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    alignItems: 'center'
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
    flex: 1
  },

  ButtonTextContainer: {
    marginLeft: 20,
    justifyContent: 'center',
    flex: 1,
  },

  CardIconOffsetContainer: {
    marginLeft: 4,
    borderRadius: 8,
    backgroundColor: isDark ? colors.palette.greyF3C : colors.palette.grey9FD,
    padding: 10,
    paddingHorizontal: 12
  } as ViewStyle,

  CardIconOffset: {
    height: 48,
    width: 48
  },

  OtherGreyStaticText: {
    color: colors.customButtonTextColor,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    marginBottom: 2
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.grey646,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle

})
