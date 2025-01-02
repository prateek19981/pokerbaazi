import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'flex-start',
    marginVertical: Device.verticalScale(16),
    paddingHorizontal: Device.verticalScale(10)
  } as ViewStyle,

  ContainerTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    letterSpacing: 0
  } as TextStyle,

  HandsContainer: {
    width: '100%',
    alignItems: 'center'
  } as ViewStyle,

  SavingsTopSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  } as ViewStyle,

  SavingsStar: {
    width: 10,
    height: 10
  } as ImageStyle,

  SavingsMainText: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    letterSpacing: 3
  } as TextStyle,

  SavingsValue: {
    fontSize: 28,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },

  ImageBackground: {
    width: Device.horizontalScale(350),
    height: Device.verticalScale(60),
    position: 'absolute',
    top: Device.verticalScale(-90),
    left: Device.horizontalScale(10),
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    overflow: 'hidden'
  } as ImageStyle,

  SavingsContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  FlatListContainer: {
    paddingTop: 10,
    paddingHorizontal: 16
  } as ViewStyle,

  ViewMoreBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderRadius: 8,
    paddingVertical: Device.verticalScale(4),
    borderWidth: 1,
    zIndex: 2,
    backgroundColor: colors.palette.white,
    elevation: 1,
    width: '100%',
    borderColor: colors.palette.greyBEB
  } as ViewStyle,

  DaysFilterMargin: { marginRight: 16 } as ViewStyle,
  EmptyListStyle: {
    alignSelf: 'center'
  } as ViewStyle,

  EmptyListInfo: {
    color: colors.palette.black212,
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 0
  } as TextStyle,

  ActionText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24
  } as TextStyle,

  ActionButton: {
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 100,
    borderRadius: 8
  } as ViewStyle,

  EmptyListMessage: {
    color: colors.palette.blue04,
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 27,
    paddingHorizontal: 0
  } as TextStyle,

  Filters: {
    background: colors.palette.white,
    elevation: 0,
    shadowColor: colors.palette.transparent,
    marginLeft: -Device.horizontalScale(16)
  } as ViewStyle,

  WinningsFilter: {
    marginTop: 0,
    width: '100%',
    marginLeft: 16
  } as ViewStyle,

  ListContainer: {
    marginVertical: Device.verticalScale(10),
    width: '100%'
  } as ViewStyle,

  FlashListStyle: {
    flex: 1
  } as ViewStyle
})
