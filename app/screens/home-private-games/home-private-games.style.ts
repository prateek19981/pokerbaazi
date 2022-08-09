import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  ContentWrapper: {
    paddingHorizontal: 16,
  } as ViewStyle,

  ModalButtonText: {
    color: colors.palette.blue,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  MessageText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  Content: {
    backgroundColor: colors.palette.white,
    width: '100%',
    height: 210,
    borderRadius: 20,
    overflow: 'hidden',
  } as ViewStyle,

  MarginHelper: {
    marginTop: 10
  } as ViewStyle,

  ModalButton: {
    width: '50%',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center'
  },

  ButtonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.greyFA,
    height: 58
  } as ViewStyle,

  InfoWrapper: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: Device.screenWidth * 0.05,
    paddingBottom: Device.screenWidth * 0.1
  } as ViewStyle,

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24,
  },

  DeletePriTableText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle,

  IconContainer: {
    marginLeft: 10,
  } as ViewStyle,

  Icon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  IconWallet: {
    marginRight: 20,
    marginLeft: 18,
  },

  DropDownContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  IconMore: {
    marginLeft: 0,
    marginTop: -2
  },

  DropDownContentContainer: {
    justifyContent: 'flex-start',
    paddingVertical: 12,
  } as ViewStyle,

  DropDownItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  } as ViewStyle,

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  IconStyleDropDown: {
    color: colors.inverseBlackWhiteColor,
  },

  ActionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: Device.screenWidth * 0.42,
    height: 35,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    borderRadius: 5,
    paddingHorizontal: 5
  },

  ActionButtonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginVertical: 20
  },

  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  },

  EmptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
  },

  EmptyText: {
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    marginHorizontal: 20
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,
})
