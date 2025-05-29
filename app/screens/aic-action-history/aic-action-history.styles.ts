import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const TAB_WIDTH = 80

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  HeaderBg: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  },
  HeaderStyle: {
    backgroundColor: colors.palette.transparent
  },

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  NavigationContainer: {
    flex: 1,
    height: 43,
  } as ViewStyle,

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_WIDTH,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

  IconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  SwipeContainerStyle: {
    flex: 1,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.greyF2,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 10,
    paddingBottom: 50,
  } as ViewStyle,

  DragButton: {
    backgroundColor: colors.palette.grey9D,
    width: 25,
    height: 5,
    borderRadius: 3,
    alignSelf: 'center',
  } as ViewStyle,
  ContentContainer: {
    flexDirection: 'row',
    paddingTop: 20,
    paddingBottom: 0,
    paddingHorizontal: 10,
    justifyContent: 'space-around'
  } as ViewStyle,
  ModalImage: {
    width: 196 * 0.6,
    height: 176 * 0.6,
  } as ImageStyle,
  InviteButton: {
    backgroundColor: colors.palette.blue04,
    width: '90%',
    height: 40,
    borderRadius: 5,
    alignSelf: 'center',
    paddingTop: 10,
    marginTop: 20,
  },
  InviteText: {
    fontSize: 14,
    color: colors.palette.white,
    alignSelf: 'center',
    textAlign: 'center',
  },
  ModalText1: {
    fontSize: 12,
    color: colors.palette.grey777,
  },
  ModalText2: {
    fontSize: 16,
    color: colors.palette.blue04,
    fontWeight: 'bold',
    fontFamily: fonts.medium,
    marginTop: 10
  },
  TextContainer: {
    marginTop: 15
  },

  CancelRevertButton: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderWidth: isDark ? 0 : 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelRevertText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,

  ModalCtaButton: {
    backgroundColor: colors.palette.yellowB5
  }

})
