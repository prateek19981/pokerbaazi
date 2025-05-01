import { createStyleSheet } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  MainContainer: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  HeaderStyle: {
    backgroundColor: colors.palette.transparent
  },
  ScreenHeaderContainer: {
    position: 'absolute',
    top: 0,
    zIndex: 5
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
  },
}))
