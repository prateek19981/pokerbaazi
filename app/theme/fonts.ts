import * as Font from 'expo-font'

const defaultFontNames = {
  'light': 'FiraSans-Light',
  'regular': 'FiraSans-Regular',
  'medium': 'FiraSans-Medium',
  'semibold': 'FiraSans-SemiBold',
  'bold': 'FiraSans-Bold',
  'italic': 'FiraSans-Italic',
}

const defaultFontPaths = {
  'FiraSans-Light': require('./fonts/FiraSans-Light.ttf'),
  'FiraSans-Regular': require('./fonts/FiraSans-Regular.ttf'),
  'FiraSans-Medium': require('./fonts/FiraSans-Medium.ttf'),
  'FiraSans-SemiBold': require('./fonts/FiraSans-SemiBold.ttf'),
  'FiraSans-Bold': require('./fonts/FiraSans-Bold.ttf'),
  'FiraSans-Italic': require('./fonts/FiraSans-Italic.ttf'),
}

export const fonts = defaultFontNames

export const initFonts = async () => {

  // Refer to ./assets/fonts/custom-fonts.md for instructions
  await Font.loadAsync(defaultFontPaths)

}
