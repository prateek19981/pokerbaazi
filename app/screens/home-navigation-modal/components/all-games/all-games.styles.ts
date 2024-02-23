import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_WIDTH } from '../../../poker-tables/poker-modals/constants'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'

export const MARGIN_HORIZONTAL = 10
export const IMAGE_WIDTH = 100
export const IMAGE_HEIGHT = IMAGE_WIDTH * 198 / 156

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.palette.whiteT90,
    overflow: 'hidden',
    maxHeight: Device.screenHeight * 80 / 100
  } as ViewStyle,

  ContainerBlur: {
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  BlurView: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },

  Header: {
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.transparent,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  } as ViewStyle,

  Nudge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.black00,
    borderRadius: 5,
    height: 4,
    width: 50,
  } as ViewStyle,

  Title: {
    color: colors.palette.black,
    fontFamily: fonts.semibold,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 13,
  } as TextStyle,

  FlatListContainerStyle: {
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  SectionContainer: {
    marginBottom: 20,
  } as ViewStyle,

  SectionListContainerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SectionContentContainer: {
    paddingRight: 20,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  Text: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black,
    paddingHorizontal: 16,
  } as TextStyle,

  GameTypeImageContainer: {
    marginVertical: 10,
    marginStart: MARGIN_HORIZONTAL * 2,
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  NewTagContainer: {
    left: -22,
    height: 0,
  } as ViewStyle,

  NewTagLottie: {
    position: 'absolute',
    left: 0,
    top: -26,
    width: 50,
    height: 50,
  } as ViewStyle,

})
