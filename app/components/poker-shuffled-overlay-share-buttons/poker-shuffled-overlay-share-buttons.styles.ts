import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
export const HEIGHT = Device.screenHeight

export const SINGLE_BUTTON_WIDTH =  Device.windowWidth / 2 - 16 - 8
const VIEW_SAVED_TEXT_WIDTH =  SINGLE_BUTTON_WIDTH - 48

export const styles = StyleSheet.create({
  SavedButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  },

  SavedButtonText: {
    width: VIEW_SAVED_TEXT_WIDTH,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },

  AbsoluteBackgroundWhiteIcon: {
    backgroundColor: colors.palette.white,
    opacity: 0.15,
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    borderRadius: 8
  },

  AbsoluteBackgroundBlueIcon: {
    backgroundColor: colors.palette.blueF7,
    opacity: 0.15,
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    borderRadius: 8
  },

  ViewSavedIconWhiteContainer: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    overflow: 'hidden'
  },

  ViewSavedIconBlueContainer: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    overflow: 'hidden'
  },

  ViewSavedFlexContainer: {
    flex: 1,
    height: 48,
    justifyContent: 'flex-end',
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden'
  },

  ButtonContainer: {
    gap: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    height: 48
  },

  FullContainer: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  },

  HalfContainer: {
    height: 48,
    width: SINGLE_BUTTON_WIDTH,
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  },

  ShareButtonTextStyle: {
    color: colors.palette.blue04,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24
  }
})
