import { colors, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (isDark = false, isRestricted = false) => ({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black181C : colors.palette.redFFF,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8
  } as ViewStyle,

  ContainerGradient: isRestricted
    ? [colors.palette.orange98, colors.palette.orange3]
    : ([colors.palette.orange24, colors.palette.orange24] as string[]),
  SubContainerGradient: isRestricted
    ? [colors.palette.orangeE62, colors.palette.red103]
    : ([colors.palette.redF27, colors.palette.redF27] as string[]),

  InfoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InfoSubContainer: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
    left: 3
  } as ViewStyle,

  Exclaimation: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 18,
    textAlign: 'center',
    verticalAlign: 'middle',
    lineHeight: 22
  } as TextStyle,

  TitleContainer: {
    marginLeft: 16,
    flex: 1
  } as ViewStyle,

  Title: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  SubTitle: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.grey909
  } as TextStyle,

  OpenSettingTextContainer: {
    flexDirection: 'row',
    gap: 2
  } as ViewStyle,

  OpenSettingText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as TextStyle,

  OpenSettingTextHighLighted: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.redF27
  } as TextStyle
})
