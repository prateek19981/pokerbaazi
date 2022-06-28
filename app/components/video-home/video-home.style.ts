import { StyleSheet, ViewStyle } from 'react-native'

export const BORDER_RADIUS = 16

export const makeStyles = (colors: any) => StyleSheet.create({
  VideoContainer: {
    position: 'absolute',
    overflow: 'hidden',
    bottom: 90,
    right: 10,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'flex-start',
  } as ViewStyle,

  VideoContainerFull: {
    position: 'absolute',
    overflow: 'hidden',
    top: 0,
    left: 0,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'flex-start',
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

  ButtonsContainer: {
    overflow: 'hidden',
    backgroundColor: colors.palette.black75,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonsContainerFullScreen: {
    paddingTop: 40,
    paddingHorizontal: 24,
  } as ViewStyle,

  PlayStyle: {

  } as ViewStyle,

  SoundStyle: {

  } as ViewStyle
})
