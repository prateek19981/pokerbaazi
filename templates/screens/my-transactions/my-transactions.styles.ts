import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import device from '../../../app/utils/device'

const width = device.screenWidth

export default StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.grey_F2,
    flex: 1,
  } as ViewStyle,

  WrapperNavigationContainer: {
    flex: 1,
    height: 43,
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 100,
  },

  TabBarStyle: {
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  } as ViewStyle,

  IndicatorStyle: {
    height: 3,
    width: 54,
    backgroundColor: colors.palette.blue_04,
    marginHorizontal: (width / 5 - 52) / 2,
  },

  LabelStyle: {
    fontSize: 9,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: -3,
  },

  IconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

})
