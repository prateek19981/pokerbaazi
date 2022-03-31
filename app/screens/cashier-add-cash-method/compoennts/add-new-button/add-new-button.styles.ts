import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddNewCardContainer: {
    paddingLeft: 16,
    paddingRight: 15,
    paddingVertical: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  AddNewCardWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  AddCardIconContainer: {
    height: 18,
    width: 26,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15
  } as ViewStyle,

  AddNewCardTittleText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: isDark ? colors.palette.white : colors.palette.blue67
  } as TextStyle,

  AddNewCardDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey8C,
    marginVertical: 5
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
    flex: 1
  }
})
