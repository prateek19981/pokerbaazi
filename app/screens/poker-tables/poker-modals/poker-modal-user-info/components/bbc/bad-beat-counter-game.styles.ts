import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../../constants'
import { Device } from '@baazi-games/rn-utils-device'

export const RunMeterNeedleHeight = 10
export const RunMeterNeedleWidth = 12
export const RunMeterNeedleBarWidth = 3
export const RunMeterNeedleBarHeight = 24
export const RunMeterProgressWidth = POPUP_WIDTH - 30
export const RunMeterInnerProgressWidth = RunMeterProgressWidth - 30
export const RunMeterLabelWidth = 48 * Device.tableScale
export const RunMeterImageSize = 20

export const RunMeterProgressBarHeight = 4

export const RunMeterColors = [
  colors.palette.blue4D,
  colors.palette.blue59,
  colors.palette.green00A5,
  colors.palette.orangeFEC,
  colors.palette.redFF4
]

export const styles = StyleSheet.create({
  StatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-start',
  } as ViewStyle,

  ShowdownContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  CounterShowdownNumber: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  BBImageContainer: {
    flexDirection: 'row',
    width: POPUP_WIDTH,
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 90,
  } as ViewStyle,

  BBImage: {
    height: 80,
    width: 108,
    justifyContent: 'center',
    alignItems: 'center',
  },

  BBText: {
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    fontSize: 24,
  } as TextStyle,

  BBTextGiven: {
    color: colors.palette.redFFF,
  } as TextStyle,

  BBTextReceived: {
    color: colors.palette.blueDCF,
  } as TextStyle,

  RunMeterNeedleContainer: {
    position: 'absolute',
    bottom: -(RunMeterNeedleBarHeight - RunMeterImageSize) / 2,
    width: RunMeterInnerProgressWidth,
  } as ViewStyle,

  RunMeterNeedle: {
    width: RunMeterNeedleWidth,
    height: RunMeterNeedleHeight,
  },

  RunMeterBar: {
    backgroundColor: colors.palette.white,
    height: RunMeterNeedleBarHeight,
    width: RunMeterNeedleBarWidth,
    left: (RunMeterNeedleWidth / 2) - (RunMeterNeedleBarWidth / 2),
    borderRadius: 16,
  } as ViewStyle,

  RunMeterProgressContainer: {
    width: RunMeterProgressWidth,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    height: RunMeterImageSize,
    position: 'absolute',
    bottom: 12,
    marginBottom: 6,
  } as ViewStyle,

  RunMeterProgressInnerContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    height: '100%',
  } as ViewStyle,

  RunMeterInfoContainer: {
    position: 'absolute',
    top: -50,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  } as ViewStyle,

  RunMeterInfoLabelContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  RunMeterFilterContainer: {
    width: 140,
    height: 32,
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderRadius: 6,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  RunMeterFilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4,
  } as ViewStyle,

  RunMeterProgress: {
    position: 'absolute',
    top: (RunMeterImageSize / 2) - (RunMeterProgressBarHeight / 2),
    left: (RunMeterProgressWidth - RunMeterInnerProgressWidth) / 2,
    flex: 1,
    width: RunMeterInnerProgressWidth,
    height: RunMeterProgressBarHeight,
    borderRadius: 200,
  } as ViewStyle,

  RunMeterImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: RunMeterInnerProgressWidth,
  } as ViewStyle,

  RunMeterLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: RunMeterProgressWidth,
    marginTop: 6
  } as ViewStyle,

  RunMeterLabel: {
    position: 'absolute',
    color: colors.palette.white,
    fontSize: 9 * Device.tableScale,
    fontFamily: fonts.medium,
    width: RunMeterLabelWidth,
    textAlign: 'center',
    top: RunMeterImageSize + 2,
    left: -RunMeterLabelWidth / 2 + (RunMeterImageSize / 2),
  } as TextStyle,

  RunMeterNeedleImage: {
    width: RunMeterImageSize,
    height: RunMeterImageSize,
  },
})
