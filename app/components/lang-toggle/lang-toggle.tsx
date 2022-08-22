import React, { FunctionComponent } from 'react'
import { Text } from 'react-native'
import { LottieView } from '../lottie-view'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { makeStyles } from './lang-toggle.styles'
import { observer } from 'mobx-react-lite'
import { AppLanguage } from '../../models/app-state'
import { translate } from '@translate'
import LangSwitch from './assets/lang-switch-hindi.json'

interface LangToggleProps {
}

export const LangToggle: FunctionComponent<LangToggleProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const text =
    store.AppStateStore.appLanguage === AppLanguage.ENGLISH
      ? translate('lobbyHome.langSwitchHindi')
      : translate('lobbyHome.langSwitchEnglish')

  return (
    <CustomTouchableOpacity
      style={styles.LangToggleContainer}
      onPress={store?.AppStateStore?.toggleAppLanguage}
    >
      <Text style={styles.LangSwitchText}>{text}</Text>
      <LottieView style={styles.LangSwitchLottie} source={LangSwitch} autoPlay loop />
    </CustomTouchableOpacity>
  )
})
