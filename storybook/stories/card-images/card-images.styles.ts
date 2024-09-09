import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: ObjectType): StyleSheet.NamedStyles<ObjectType> => StyleSheet.create({

  ScreenContainer: {
    flex: 1
  } as ViewStyle,

  TabContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  SwitchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 20,
    paddingHorizontal: 16
  } as ViewStyle,

  DarkModeText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  ListContainer: {
    paddingHorizontal: 16,
    alignItems: 'center',
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  CardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.cardViewSeparatorColor,
    borderRadius: 12
  } as ViewStyle,

  Card: {
    width: 40,
    height: 60
  },

  CardName: {
    marginTop: 8,
    width: 100,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor
  } as TextStyle

})
