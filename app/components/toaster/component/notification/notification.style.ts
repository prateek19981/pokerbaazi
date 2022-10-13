import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ModalContainerStyle: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    height: 120,
    paddingHorizontal: 9,
    width: '100%',
  } as ViewStyle,

  Container: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: isDark ? colors.palette.greyE2 : colors.palette.black50,
    padding: 9,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: '100%',
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.inverseWhiteBlackColor,
  } as TextStyle,

  Body: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: isDark ? colors.palette.black50 : colors.palette.greyDC,
  } as TextStyle,

  IconImage: {
    height: 40,
    width: 40,
    marginRight: 8,
  } as ImageStyle,

  WithImageView: {
    width: '85%'
  } as ViewStyle,

})
