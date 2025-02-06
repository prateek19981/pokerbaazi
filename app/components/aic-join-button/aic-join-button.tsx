import { useStores } from '@models'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, useRef } from 'react'
import { CustomFastText, CustomPressable } from '../custom-native-components'
import { styles } from './aic-join-button.styles'

interface AICJoinButtonProps {
  bottomSheetId?: string
  navigateTo?: string
  onPress?: () => void
}

export const AICJoinButton: FC<AICJoinButtonProps> = (props) => {
  const { bottomSheetId = '', navigateTo = 'AICScreen', onPress } = props
  const store = useStores()

  const onJoinPress = useRef((): void => {
    onPress?.()
    store.ToasterStore.removeBottomSheetDialog(bottomSheetId)
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_MODAL_JOIN_CLICKED, store.AuthStore)
    if (RootNavigation.canGoBack()) {
      RootNavigation.goBack()
    }
    RootNavigation.navigate(navigateTo)
  }).current

  return (
    <CustomPressable style={styles.JoinButton} onPress={onJoinPress}>
      <CustomFastText style={styles.JoinText}>Join Now</CustomFastText>
    </CustomPressable>
  )
}
