import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const BOTTOM_BUTTONS_HEIGHT = 106
const bottomPaddingFlatlist = BOTTOM_BUTTONS_HEIGHT + 20

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  },
  HeaderContainer: {
    backgroundColor: colors.palette.black00
  },
  FlexContainer: {
    flex: 1
  },
  ColumnWrapper: { // right to left wrapper
    flex: 1,
    gap: 16
  },
  ContentContainer: { // top to bottom wrapper
    gap: 16,
    paddingBottom: bottomPaddingFlatlist
  },
  FlatList: {
    flex: 1,
    paddingHorizontal: 16
  },

  FrameNotSelected: {
    position: 'absolute',
    top: 12,
    right: 12,
    height: 24,
    width: 24,
    borderRadius: 24,
    borderColor: colors.palette.white,
    borderWidth: 1
  },
  FrameSelected: {
    position: 'absolute',
    top: 12,
    right: 12,
    borderRadius: 24,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.blue06,
    justifyContent: 'center',
    alignItems: 'center'
  },
  FrameContainer: {
    width: Device.windowWidth / 2 - 16 - 8,
    aspectRatio: 0.58,
    borderRadius: 16,
    overflow: 'hidden'
  },
  PressableFrameContainer: {
    height: '100%',
    width: '100%'
  },
  FrameStyle: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain'
  },
  BottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    width: Device.windowWidth,
    height: BOTTOM_BUTTONS_HEIGHT,
    backgroundColor: colors.palette.black00,
    gap: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  ShareButtonContainer: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center'
  },
  BackButtonContainer: {
    flex: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    borderColor: colors.palette.white,
    borderWidth: 1,
    backgroundColor: colors.palette.black00,
    justifyContent: 'center',
    alignItems: 'center'
  },
  ShareButtonContainerDisabled: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.grey646,
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center'
  },
  GoBackStyle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  ShareStyle: {
    color: colors.palette.blue04,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  ShareStyleDisabled: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 16,
  }
})
