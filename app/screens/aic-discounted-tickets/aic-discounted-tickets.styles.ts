import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  ListContainer: {
    flex: 1
  },
  ListContentContainer: {
    paddingTop: 8
  },
  HeaderBg: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  },
  HeaderStyle: {
    backgroundColor: colors.palette.transparent
  },
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle
})
