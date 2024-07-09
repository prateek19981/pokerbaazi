import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { HEADER_HEIGHT } from '@components'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LoaderContainer: {
    zIndex: 13,
    ...StyleSheet.absoluteFillObject,
    paddingBottom: Device.screenHeight * 0.16,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
  } as ViewStyle,

  BottomSheetListContentContainerStyle: {
    justifyContent: 'flex-start',
    paddingBottom: 100,
  } as ViewStyle,

  HandleIndicatorStyle: {
    backgroundColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  RightComponent: {
    width: 85,
    height: 25,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  RightComponentText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.white,
  },

  CardViewContentContainer: {
    width: '100%',
  },

  CardViewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  LeftColumn: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  FieldTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  PaddingBottom: {
    height: 100,
  } as ViewStyle,

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  FooterImage: {
    width: 222,
    height: 47,
    alignSelf: 'center',
    marginVertical: 50,
  } as ImageStyle,

  ImageContainer: {
    position: 'relative',
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start'
  } as ViewStyle,

  PaginationStyle: {
    marginBottom: 6
  } as ViewStyle,

  BlueBG: {
    backgroundColor: colors.palette.blue67
  } as ViewStyle,

  TotalBalance: {
    fontSize: 28,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  } as TextStyle,

  Flex: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    paddingTop: Device.statusBarHeight,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20
  } as ViewStyle,

  HeaderIcon: {
    marginRight: 4,
    height: 35,
    width: 35
  },

  HeaderTitle: {
    fontSize: 20,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    flex: 0
  } as TextStyle,
})
