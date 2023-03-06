import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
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
  ImageDark: {
    width: 15.5,
    height: 11.5,
  } as ImageStyle,
  ImageContainer: {
    paddingTop: 5,
    justifyContent: 'flex-start',
    position: 'absolute'
  },
  LimitText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: isDark ? colors.palette.whiteEA : colors.palette.black54,
    alignSelf: 'center',
    paddingTop: 15,
  },
  TextContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignSelf: 'center',
    width: 100,
    marginLeft: -46,
  },
  EndColorView: {
    height: 4,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  FillColorView: {
    height: 4,
    position: 'absolute',
    top: 0,
    left: 0,
  }

})
