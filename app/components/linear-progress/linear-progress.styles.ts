import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ProgressBox: {
    borderRadius: 2,
    backgroundColor: colors.palette.transparent,
    paddingBottom: 20
    // overflow: 'hidden',
    // flexDirection: 'row-reverse'
  } as ViewStyle,
  Image: {
    width: 12,
    height: 7.68,
  } as ImageStyle,
  ImageContainer: {
    paddingTop: 5,
    justifyContent: 'flex-start',
    position: 'absolute'
  },
  LimitText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.black54,
    alignSelf: 'center',
    paddingTop: 15,
  },
  TextContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignSelf: 'center',
    width: 100,
    marginLeft: -46,
  }

})
