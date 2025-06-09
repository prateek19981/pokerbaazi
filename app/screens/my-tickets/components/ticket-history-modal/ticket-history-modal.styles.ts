import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    padding: 16,
    paddingBottom: 42,
    gap: 10
  } as ViewStyle,

  ModalHeaderContainer: {
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  SourceText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey7C
  } as TextStyle,

  ListContainer: {
    paddingTop: 10,
    marginBottom: 10
  } as ViewStyle,

  Separator: {
    height: 14
  } as ViewStyle,

  List: {
    flexGrow: 1
  } as ViewStyle,

  BottomBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 12
  } as ViewStyle,

  ConfirmButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle

})