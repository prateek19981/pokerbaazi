import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
    zIndex: 2,
  } as ViewStyle,

  LeftContainerLarge: {
    width: 300
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  Filter: {
    paddingVertical: 15
  } as ViewStyle,

  DataContainer: {
    flexGrow: 1,
    alignContent: 'center',
    paddingHorizontal: 25
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

  PromotionalCard: {
    marginBottom: 29,
    marginTop: 34
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.white,
    bottom: 0,
    width: '100%',
  } as ViewStyle,

  FilterModalStyle: {
    margin: 0,
    backgroundColor: colors.transparent,
    zIndex: 10,
  } as ViewStyle,

  FilterModalContainer: {
    justifyContent: 'flex-end',
    bottom: 0,
  } as ViewStyle,

  FilterModalOptionContainer: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
    backgroundColor: colors.palette.white,
    height: 44,
    padding: 9,
    marginHorizontal: 17,
    flexDirection: 'row',
  } as ViewStyle,

  FilterModalWrapper: {
    flexGrow: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  FilterModalHeader: {
    fontSize: 15,
    color: colors.palette.grey8B,
    paddingLeft: 11,
  } as TextStyle,

  FilterDoneText: {
    fontSize: 15,
    color: colors.palette.blueAFF,
  } as TextStyle,

  FilterHeaderContainer: {
    backgroundColor: colors.palette.whiteF8,
    height: 44,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 9,
    flexDirection: 'row',
  } as ViewStyle,

})
