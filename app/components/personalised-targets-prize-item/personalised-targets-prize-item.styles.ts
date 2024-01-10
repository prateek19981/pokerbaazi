import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  PrizeContainer: {
    marginTop: 8,
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    backgroundColor: colors.palette.blue1F4,
    borderColor: colors.palette.yellowFFE,
    borderRadius: 4,
    marginHorizontal: 10,
    padding: 5,
  } as ViewStyle,

  PrizeTextBox: {
    flex: 1
  } as ViewStyle,

  PrizeIcon: {
    height: 20,
    width: 20,
    marginRight: 6
  } as ImageStyle,

  PrizeText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  TourneyStartDate: {
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

})
