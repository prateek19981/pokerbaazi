import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const IMAGE_RATIO = 40 / 60
const IMAGE_WIDTH = 46
const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_RATIO

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionContainer: {
    marginTop: 24,
    marginBottom: 10,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK,
  } as ViewStyle,

  SectionContainerPractice: {
    marginTop: 24,
    marginBottom: 60,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK,
  } as ViewStyle,

  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FlashScrollableView: {
    marginTop: 6,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  DescriptionContainer: {
    marginHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  RecommendedStyle: {
    position: 'absolute',
    height: IMAGE_HEIGHT,
    width: IMAGE_WIDTH,
    bottom: -2,
    left: 8,
  },

  SectionMainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  } as ViewStyle,

  SectionMainTitle: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    marginLeft: IMAGE_WIDTH + 10,
    lineHeight: 18,
    textAlign: 'left',
  } as TextStyle,

  SectionSubTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    textAlign: 'right',
    marginRight: 6,
  } as TextStyle,

  RedirectionIcon: {
    borderWidth: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  OFCItemContainer: {
    width: 340
  } as ViewStyle

})
