import React from 'react'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { CustomLottieView } from '../custom-lottie-view'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { AppLanguage } from '../../models/app-state'

import LangSwitch from './assets/lang-switch-hindi.json'

import { makeStyles } from './lang-toggle.styles'

export const LangToggle = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const text =
    store.AppStateStore.appLanguage === AppLanguage.ENGLISH
      ? translate('lobbyHome.langSwitchHindi')
      : translate('lobbyHome.langSwitchEnglish')

  return (
    <CustomTouchableOpacity
      testID={text}
      style={styles.LangToggleContainer}
      onPress={store?.AppStateStore?.toggleAppLanguage}
    >
      <CustomText style={styles.LangSwitchText}>{text}</CustomText>
      <CustomLottieView style={styles.LangSwitchLottie} source={LangSwitch} autoPlay loop />
    </CustomTouchableOpacity>
  )
})
