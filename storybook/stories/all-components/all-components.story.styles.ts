import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  PokerTvContainer: {
    flexDirection: 'row',
  },

  AudioButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  } as ViewStyle,

  Button: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 5
  },

  ButtonTitle: {
    fontSize: 12,
    color: colors.palette.white
  },

  HorizontalSliders: {} as ViewStyle,
  VerticalSliders: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  } as ViewStyle,
  LottieStyle: {
    width: 155,
    height: 155,
    alignSelf: 'center',
  } as ViewStyle,
  CardView: {
    alignSelf: 'center',
    borderRadius: 10,
    width: 1095 * 0.12,
    height: 1607 * 0.12,
  } as ViewStyle,
  CardViewImage: {
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
    height: '100%',
  } as ImageStyle,
  Switch: {
    paddingHorizontal: 0,
    alignItems: 'center',
  },
  CustomIcon: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  M10: {
    margin: 10
  },
  HorizontalSliderContainer: {
    height: 50
  },
  VerticalSliderContainer: {
    width: 50,
    height: 200
  },
  PieChartContainer: {
    alignSelf: 'center'
  }
})
