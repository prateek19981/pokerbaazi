import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const ITEM_MARGIN = (Device.screenWidth - (136 * 2)) / 3

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BodyText: {
    color: colors.palette.greyFC,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  MarginBottomZero: {
    marginBottom: 0
  },

  HeaderIcon: {
    height: 24,
    width: 24
  },

  InfoIcon: {
    height: 14,
    width: 14,
    marginRight: 4
  },

  RowCenter: {
    flexDirection: 'row'
  }

})
