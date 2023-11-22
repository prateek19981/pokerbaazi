import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'

const IMAGE_HEIGHT = 200

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    height: Device.screenHeight
  } as ViewStyle,

  CardView: {
    marginTop: -IMAGE_HEIGHT / 3,
    marginHorizontal: 16,
    paddingVertical: 40,
    paddingHorizontal: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    height: IMAGE_HEIGHT,
  } as ViewStyle,

  InfoText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: isDark ? colors.palette.white : colors.palette.black212,
    textAlign: 'center',
    marginBottom: 10,
  } as TextStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
  } as ViewStyle,
})
