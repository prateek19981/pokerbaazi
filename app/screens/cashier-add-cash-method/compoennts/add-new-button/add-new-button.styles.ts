import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    marginRight: 3
  } as ViewStyle,

  AddNewCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    paddingVertical: 16
  } as ViewStyle,

  AddNewCardWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    flex: 1
  } as ViewStyle,

  AddCardIconContainer: {
    height: 40,
    width: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15
  } as ViewStyle,

  AddNewCardTittleText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  AddNewCardDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    // lineHeight: 17,
    color: colors.palette.grey8C,
    marginTop: 4
  } as TextStyle,

  AddCardMethodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  CardSvgContainer: {
    marginRight: 10
  } as ViewStyle,

  AddCardType: {
    height: 12,
    width: 37,
  } as ImageStyle,

  Flex: {
    flex: 1,
    justifyContent: 'center',
  }
})
