import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
  } as ViewStyle,

  ListContentContainer: {
    flex: 1,
    paddingBottom: 12,
    paddingHorizontal: 18,
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Tile: {
    marginVertical: 6,
    borderRadius: 10,
  } as ViewStyle,

  PromotionalCard: {
    marginTop: 14,
    marginBottom: 29,
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1,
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
