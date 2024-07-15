import * as Font from 'expo-font'
import { createIconSetFromIcoMoon } from 'react-native-vector-icons'
import Reanimated from 'react-native-reanimated'

import icoMoonConfig from './IcoMoon-Config.json'

// https://react-native-elements.github.io/react-native-elements/docs/icon.html#custom-icon-fonts
// https://github.com/oblador/react-native-vector-icons#custom-fonts
// https://github.com/oblador/react-native-vector-icons/issues/965
// https://docs.expo.io/guides/icons/
// https://icons.expo.fyi

export const initIcons = async () => {
  await Font.loadAsync({ 'custom-icons-fonts': require('./IcoMoon.ttf') })
}

export const Icon = createIconSetFromIcoMoon(icoMoonConfig, 'custom-icons-fonts')
export const ReanimatedIcon = Reanimated.createAnimatedComponent(Icon)
