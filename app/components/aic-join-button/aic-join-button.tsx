import React from 'react'
import { CustomPressable, CustomFastText } from '../custom-native-components'
import { useStores } from '@models'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { styles } from './aic-join-button.styles'

interface AICJoinButtonProps {
  bottomSheetId?: string
  navigateTo?: string
}
export const AICJoinButton = (props: AICJoinButtonProps): React.JSX.Element => {
  const { bottomSheetId = '', navigateTo = 'AICScreen' } = props
  const store = useStores()
  const onPress = (): void => {
    store.ToasterStore.removeBottomSheetDialog(bottomSheetId)
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_MODAL_JOIN_CLICKED, store.AuthStore)
    if (RootNavigation.canGoBack()) {
      RootNavigation.goBack()
    }
    RootNavigation.navigate(navigateTo)
  }
  return (
    <CustomPressable style={styles.JoinButton} onPress={onPress}>
      <CustomFastText style={styles.JoinText}>Join Now</CustomFastText>
    </CustomPressable>
  )
}