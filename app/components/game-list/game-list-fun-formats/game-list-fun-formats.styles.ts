import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { CustomImageStyle } from '@components'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -10,
  } as ViewStyle,

  FlashScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
    paddingLeft: 180,
  } as ViewStyle,

  SectionContainer: {
    marginTop: 6,
    marginBottom: 6,
    flex: 1,
    flexDirection: 'column',
    paddingVertical: 10,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK
  } as ViewStyle,

  AnimatedDescription: {
    position: 'absolute',
    height: 100,
    borderRadius: 10,
    top: 16,
    left: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  SectionMainTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 20,
    textAlign: 'center',
    marginLeft: 6,
  } as TextStyle,

  BannerContainer: {
    marginRight: 16,
    marginBottom: 16,
  } as ViewStyle,

  BannerContainerImage: {
    width: 128,
    height: 80,
  } as CustomImageStyle,

  FunImage: {
    width: 70,
    height: 70,
  } as CustomImageStyle
})
