import React from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { translate } from '@translate'

import { CustomText, CustomView, Switch } from '@components'
import { ACTIVE_TRACK_COLOR, INACTIVE_TRACK_COLOR, THUMB_COLOR, styles } from './raf-lang-toggle.styles'
import { trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { RAF_PLOTLINE_TEST_ID } from '@constants'

export const RAFLangToggle = observer(() => {
  const store = useStores()
  const text = store.AppStateStore.isAppLanguageEnglish ? translate('referAndEarn.hi') : translate('referAndEarn.en')
  const onToggle = () => {
    store.AppStateStore?.toggleAppLanguage()

    try {
      trackEventCleverTap(
        TRACK_EVENTS.RAF_LANG_CHANGED,
        store.AuthStore,
        {
          language: text,
          screenName: store.NavigationState.currentRouteName || ""
        },
        true,
        true
      )
    } catch (error) {
      
    }
  }

  return (
    <CustomView testID={RAF_PLOTLINE_TEST_ID.LANG_CONTAINER} style={styles.LangToggleContainer}>
      <CustomText style={styles.LangSwitchText}>{text}</CustomText>
      <Switch
        thumbStyle={styles.ThumbStyle}
        style={styles.ToggleStyle}
        value={!store.AppStateStore.isAppLanguageEnglish}
        activeTrackColor={ACTIVE_TRACK_COLOR}
        inActiveTrackColor={INACTIVE_TRACK_COLOR}
        isShowAnimation
        onToggle={onToggle}
        thumbColor={THUMB_COLOR}
      />
    </CustomView>
  )
})
