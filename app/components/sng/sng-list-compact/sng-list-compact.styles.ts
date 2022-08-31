import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SngScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  Shimmer: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    width: 200,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyEC
  } as ViewStyle,

  ShimmerContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ShimmerStyle: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    width: 200,
    backgroundColor: colors.cardViewBackgroundColor,
    marginBottom: 16,
    borderRadius: 16,
  } as ViewStyle,

  FooterContainer: {
    marginHorizontal: 32,
    marginVertical: 8,
    height: 130,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FooterContainerButton: {
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    borderRadius: 4,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  } as ViewStyle,

  FooterText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  FooterTextButton: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,
})
