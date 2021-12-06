import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  Container: {
    flex: 1,
    paddingHorizontal: 17.5
  } as ViewStyle,

  TagView: {
    flexDirection: 'row',
    marginTop: 20,
  } as ViewStyle,

  Tag: {
    fontSize: 10,
    lineHeight: 20,
    backgroundColor: colors.palette.greyE1E,
    paddingHorizontal: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 4.5,
    marginRight: 12,
  } as TextStyle,

  BlankView: {
    flex: 1
  } as ViewStyle,

  Title: {
    fontSize: 16,
    fontFamily: fonts.medium,
    marginTop: 16
  } as TextStyle,

  TabNavigator: {
    height: 430
  } as ViewStyle,

  PromoCard: {
    marginBottom: 29,
    marginTop: 24
  } as ViewStyle,

  DescriptionText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    fontWeight: '400',
  } as TextStyle,

  ToggleText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.blue28
  } as TextStyle,

  DescriptionTitle: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

})
