import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  LottieWrapperContainer: {
    zIndex: -1,
  },
  LottieContainer: {
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    flexDirection: 'row',
  } as ViewStyle,

  LottieStyle: {
    width: '100%',
    height: 700,
    backgroundColor: colors.palette.black35
  },
  ButtonBox: {
    height: 30,
    width: 80,
    marginVertical: 3,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonTitle: {
    color: colors.palette.white,
  },
  ButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    flexWrap: 'wrap',
  },
  ArrowButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    margin: 3,
  },

  ArrowButton: {
    alignItems: 'center',
    width: 80 * Device.tableScale,
    height: 17 * Device.tableScale,
    paddingVertical: 0,
    marginHorizontal: 9 * Device.tableScale,
    marginVertical: 2 * Device.tableScale,
    backgroundColor: colors.palette.blueDC,
    zIndex: 1000,
    borderRadius: 3,
  },

  ArrowButtonSmall: {
    alignItems: 'center',
    width: 20,
  },

  ElementsCountText: {
    width: 30 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
    fontWeight: 'bold',
    lineHeight: 20 * Device.tableScale,
    textAlign: 'center',
  },
  ArrowButtonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
    zIndex: 3,
  },

  LottieUrlTextInput: {
    height: 50,
    backgroundColor: colors.palette.blue2SK,
    padding: 12,
    borderRadius: 10,
  } as TextStyle
})
