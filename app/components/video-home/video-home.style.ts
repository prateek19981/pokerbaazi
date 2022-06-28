import { StyleSheet, ViewStyle } from 'react-native'

export const BORDER_RADIUS = 16

export const makeStyles = (colors: any) => StyleSheet.create({
  VideoContainer: {
    position: 'absolute',
    bottom: 90,
    right: 10,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'center',
  } as ViewStyle,

  VideoContainerFull: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'center',
  } as ViewStyle,

  VideoStyle: {
    position: 'absolute',
    backgroundColor: colors.palette.transparent,
    borderRadius: BORDER_RADIUS,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },

  LoaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  PlayStyle: {
    position: 'absolute',
    top: 16,
    left: 16,
  } as ViewStyle,

  SoundStyle: {
    position: 'absolute',
    top: 12,
    right: 12,
  } as ViewStyle
})
