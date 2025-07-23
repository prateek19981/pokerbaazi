import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  EmptyComponent: {
    flex: 1
  } as ViewStyle,

  List: {
    margin: 14,
    paddingBottom: 40,
    flexGrow: 1
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    marginBottom: 8
  } as ViewStyle,

  MarginBottom: {
    marginBottom: 72
  } as ViewStyle,

  EmptyTextContainer: {
    alignItems: 'center',
    gap: 4
  } as ViewStyle,

  EmptyText: {
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  EmptyDescription: {
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  Separator: {
    height: 14
  } as ViewStyle,

  BottomSection: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    width: Device.screenWidth,
    backgroundColor: colors.palette.white,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowColor: colors.palette.black00,
    shadowOpacity: 0.4,
    shadowRadius: 4,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,

  PastBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: Device.screenWidth / 1.2,
    paddingVertical: 12

  } as ViewStyle,

  BtnText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle

}))