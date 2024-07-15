import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SmallCardView: {
    marginBottom: 10,
    height: 72,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginHorizontal: 15,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems:'center'
  } as ViewStyle,

  ButtonTextContainer: {
    marginLeft: 20,
    flex: 1,
  } as TextStyle,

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
  } as ImageStyle,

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
