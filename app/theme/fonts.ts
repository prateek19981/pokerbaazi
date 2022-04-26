import * as Font from 'expo-font'

const defaultFontNames = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  semibold: 'FiraSans-SemiBold',
  bold: 'FiraSans-Bold',
}

const defaultFontPaths = {
  'FiraSans-Regular': require('./fonts/FiraSans-Regular.ttf'),
  'FiraSans-Medium': require('./fonts/FiraSans-Medium.ttf'),
  'FiraSans-SemiBold': require('./fonts/FiraSans-SemiBold.ttf'),
  'FiraSans-Bold': require('./fonts/FiraSans-Bold.ttf'),
}

export const fonts = defaultFontNames

export const initFonts = async () => {
  // Refer to ./index.ts/fonts/custom-fonts.md for instructions
  await Font.loadAsync(defaultFontPaths)
}
