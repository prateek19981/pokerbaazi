import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    marginHorizontal: 15,
    marginTop: 14,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    paddingLeft: 11,
    paddingRight: 8,
    paddingVertical: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB
  } as ViewStyle,

  TourneyName: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    flex: 1
  } as TextStyle,

  TimeIconContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  StartDate: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyB3,
    marginLeft: 4
  } as TextStyle,

  ContentContainer: {
    paddingVertical: 13,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  DataItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  DataItemImage: {
    height: 16,
    width: 16,
  } as ViewStyle,

  DataItemValue: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 4
  } as TextStyle,

  DataItemIcon: {
    paddingHorizontal: 2
  } as ViewStyle,

  DataItemLabel: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyA9A,
    marginTop: 5,
  } as TextStyle,

})
