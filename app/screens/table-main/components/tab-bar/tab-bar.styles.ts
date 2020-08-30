import { StyleSheet, ViewStyle } from 'react-native'
import { cardAspectRatio, colors } from '@theme'
import { Device } from '@utils'
import { tableDimensions } from '../../adjuster'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.transparent,
    height: 50,
    paddingHorizontal: 12,
    width: Device.windowWidth,
  },
  Icon: {
    height: 40 * tableDimensions.ratio,
    width: 40 * tableDimensions.ratio,
  },
  ButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  ButtonTab: {
    alignItems: 'center',
    backgroundColor: colors.palette.black1A,
    borderRadius: 30 * tableDimensions.ratio,
    height: 30 * tableDimensions.ratio,
    justifyContent: 'center',
    marginHorizontal: 3,
    width: 72 * tableDimensions.ratio,
    borderColor: colors.palette.blue48,
    borderWidth: 1,
  },
  ButtonTitle: {
    color: colors.palette.whiteFF,
    fontFamily: 'FiraSans-Regular',
    fontSize: 8 * tableDimensions.ratio,
    lineHeight: 9,
    marginTop: 2 * tableDimensions.ratio,
  },
  ButtonShadow: {
    height: 75 * tableDimensions.ratio,
    width: 110 * tableDimensions.ratio,
    left: -20 * tableDimensions.ratio,
    top: -25 * tableDimensions.ratio,
    position: 'absolute',
  },
  IconPlus: {
    height: 12 * tableDimensions.ratio,
    width: 12 * tableDimensions.ratio,
  },
  IconWarning: {
    height: 15 * tableDimensions.ratio,
    position: 'absolute',
    right: -3,
    top: -7,
    width: 15 * tableDimensions.ratio,
    zIndex: 100,
  },
  TabCard: {
    width: 15,
    height: 20,
    borderWidth: 1,
    alignSelf: 'center',
    borderRadius: 5,
    aspectRatio: cardAspectRatio,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
  badge: {
    borderRadius: 9,
    height: 15,
    minWidth: 0,
    width: 15,
  },
  badgeContainer: {
    position: 'absolute',
    top: -3,
    right: 2,
  },
  badgeText: {
    fontSize: 10,
    paddingHorizontal: 0,
  },
})
