import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end',
    flex: 1
  } as ViewStyle,

  ModalContentContainer: {
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  },

  ButtonContainer: {
    backgroundColor: colors.palette.blue04,
    height: 48,
    width: Device.windowWidth - 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: Device.isAndroid ? 30 : Math.min(Device.insetBottom, 50)
  },
  AvatarsRemoved: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    fontSize: 16,
    marginTop: 24,
    marginBottom: 4
  },
  ExpiredText: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18
  },
  ExpiredOn: {
    color: colors.palette.redD5,
    fontFamily: fonts.medium,
    lineHeight: 18,
    fontSize: 12
  },
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  },
  ArrowContainer: {
    marginHorizontal: 5,
    marginLeft: 10,
    // borderWidth: 1,
    height: 24,
    // flex: 1,
    flexDirection: 'row',
    alignItems: 'center'

  },
  IconsContainer: {
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    width: 248,
    height: 98,
    justifyContent: 'center'
  },
  LeftIcon: {
    height: 74,
    width: 74
  },
  RightIcon: {
    height: 96,
    width: 96
  },
  ImageStyle: {
    position: 'absolute',
    height: 107,
    width: 248
  },
  ImageBackgroundStyle: {
    position: 'absolute',
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    height: 98,
    width: 200,
    gap: 44,
    justifyContent: 'center'
  }
})
