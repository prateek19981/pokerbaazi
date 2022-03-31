import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    justifyContent: 'flex-start',
    margin: 0,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60
  } as ViewStyle,

  ModalContainer: {
    height: '100%',
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  BlindStructure: {
    height: 31,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  } as ViewStyle,

  BlindStructureTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,

  ListContainer: {
  } as ViewStyle,

  CloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyA7,
  } as ViewStyle,

  HeaderBlind: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
    borderBottomColor: isDark ? colors.headerColor : colors.palette.greyA7,
  } as ViewStyle,
  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  FlatListStyle: {
    marginBottom: Device.isIphoneX ? 100 : 80
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
    borderBottomColor: isDark ? colors.palette.grey21 : colors.palette.greyE6,
    borderBottomWidth: 1,
  } as ViewStyle,

  TableItemContainer: {
    flexDirection: 'row',
    borderBottomColor: isDark ? colors.palette.grey36 : colors.palette.greyE6,
    borderBottomWidth: 1,
    height: 50
  } as ViewStyle,

  Column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  } as ViewStyle,

  Minion: {
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey71,
    fontFamily: fonts.regular,
  },

  Paragraph: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00
  },

  Empty: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 250,
  } as ViewStyle,

  H45: {
    height: 45
  },

  H55: {
    height: 55
  }

})
