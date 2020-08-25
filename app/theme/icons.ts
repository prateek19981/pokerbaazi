import * as Font from 'expo-font'
import { FontAwesome, MaterialIcons } from '@expo/vector-icons'

// https://react-native-elements.github.io/react-native-elements/docs/icon.html#custom-icon-fonts
// https://github.com/oblador/react-native-vector-icons#custom-fonts
// https://github.com/oblador/react-native-vector-icons/issues/965
// https://docs.expo.io/guides/icons/
// https://icons.expo.fyi

export const initIcons = async () => {
  await Promise.all([
    Font.loadAsync(FontAwesome.font),
    Font.loadAsync(MaterialIcons.font),
    Font.loadAsync({
      'custom-icons-fonts': require('./fonts/icomoon.ttf')
    }),
  ])
}
