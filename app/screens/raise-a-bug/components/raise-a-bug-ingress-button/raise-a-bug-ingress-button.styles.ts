import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  IngressContainer: {
    height: 24,
    borderRadius: 34,
    width: 100,
    backgroundColor: colors.palette.black252,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  TableIngress: {
    backgroundColor: colors.palette.black11,
    height: 26
  },
  Icon: {
    marginRight: 5
  },
  ReportIcon: {
    height: 14,
    width: 14
  },
  Title: {
    fontSize: 10,
    color: colors.palette.white
  },
  BetaBadge: {
    height: 10,
    borderRadius: 10,
    backgroundColor: colors.palette.redF27,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    position: 'absolute',
    top: -5,
    right: 8
  },
  BetaText: {
    fontSize: 8,
    lineHeight: 10,
    color: colors.palette.white
  },
  PlotlineTest: {
    position: 'absolute',
    zIndex: 100,
    top: -10,
    bottom: -5,
    right: -5,
    left: -5
  }
})
