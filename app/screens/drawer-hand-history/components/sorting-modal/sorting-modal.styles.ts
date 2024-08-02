import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FilterModal: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 40
  } as ViewStyle,

  FiltersHeading: {
    fontSize: 16,
    lineHeight: 18,
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  TitleContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black008,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black008,
    justifyContent: 'center'
  } as ViewStyle,

  FilterModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  FilterModalContentContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  } as ViewStyle,

  FilterRow: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FilterRowText: {
    marginLeft: 12,
    color: colors.palette.black212,
    paddingVertical: 16
  } as TextStyle,

  BottomBorder: {
    borderBottomColor: colors.palette.grey158,
    borderBottomWidth: 0.5
  } as ViewStyle
})
