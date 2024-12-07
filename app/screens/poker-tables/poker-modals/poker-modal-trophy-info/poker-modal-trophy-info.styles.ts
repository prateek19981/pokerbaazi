import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { TextStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.TROPHY_INFO_MODAL
  },

  ModalContainer: {
    justifyContent: 'flex-end'
  },

  ModalContentContainerStyle: {
    overflow: 'visible'
  },

  ParentWrapper: {
    paddingBottom: 60,
    alignItems: 'center',
    backgroundColor: colors.palette.black0E1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24
  } as ViewStyle,

  BgBackgroundImage: {
    position: 'absolute',
    width: '100%',
    aspectRatio: 1.1009
  } as ImageStyle,

  TrophyIconContainer: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: 230 * Device.tableScale,
    height: 154 * Device.tableScale,
    marginTop: -40 * Device.tableScale
  } as ViewStyle,

  TrophyIconBack: {
    width: 230 * Device.tableScale,
    height: 210 * Device.tableScale,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: -10 * Device.tableScale
  } as ImageStyle,

  TrophyIcon: {
    width: 100 * Device.tableScale,
    height: 150 * Device.tableScale,
    resizeMode: 'contain',
    bottom: 15 * Device.tableScale
  } as ImageStyle,

  TrophyIconFront: {
    position: 'absolute',
    width: 230 * Device.tableScale,
    height: 61 * Device.tableScale,
    resizeMode: 'contain'
  } as ImageStyle,

  TourneyTitle: {
    color: colors.palette.white,
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    marginTop: 10 * Device.tableScale,
    marginBottom: 6 * Device.tableScale,
    textAlign: 'center',
    fontFamily: fonts.bold,
    width: 296 * Device.tableScale
  } as TextStyle,

  WinnerInfoWrapper: {
    height: 174 * Device.tableScale,
    overflow: 'visible',
    marginTop: 10 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  WonSectionBorderImg: {
    width: 296 * Device.tableScale,
    height: 131 * Device.tableScale,
    position: 'absolute',
    bottom: 31 * Device.tableScale,
    alignItems: 'center'
  } as ImageStyle,

  EntriesContainer: {
    width: 150 * Device.tableScale,
    height: 46 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'space-around',
    position: 'relative',
    top: -6 * Device.tableScale
  } as ViewStyle,

  EntriesImage: {
    width: 12 * Device.tableScale,
    height: 12 * Device.tableScale
  } as ImageStyle,

  EntriesNumber: {
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.greyD3D,
    top: -6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  EntriesText: {
    fontSize: 14 * Device.tableScale,
    lineHeight: 18 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
    textAlign: 'center'
  } as TextStyle,

  DateContainer: {
    backgroundColor: colors.palette.black212,
    width: 248 * Device.tableScale,
    height: 34 * Device.tableScale,
    borderRadius: 8 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 5 * Device.tableScale
  } as ViewStyle,

  DateImage: {
    height: 16 * Device.tableScale,
    width: 15 * Device.tableScale,
    marginRight: 5 * Device.tableScale
  } as ImageStyle,

  DateText: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.regular
  } as TextStyle,

  WonBackgroundImg: {
    width: 262 * Device.tableScale,
    height: 62 * Device.tableScale,
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  WonText: {
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.goldC7
  } as TextStyle
})
