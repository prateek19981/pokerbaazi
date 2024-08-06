import React from 'react'
import { observer } from 'mobx-react-lite'
import { CustomFastText, CustomImage, CustomPressable, CustomView } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { styles } from './share-buttons-footer.styles'
import { translate } from '@translate'
import { useShare } from '../../hooks'
import { RAF_PLOTLINE_TEST_ID, SHARE_FROM } from '@constants'
import { base64Whatsapp, base64WhatsappHindi } from '../../assets'

interface ShareButtonsFooterProps {
  style: any
  showHindiText: boolean
}

export const ShareButtonsFooter: React.FC<ShareButtonsFooterProps> = observer((props) => {
  const store = useStores()
  const { showHindiText, style } = props
  const { onShare, onWhatsAppShare, isWhatsappInstalled, referralCode } = useShare()

  const whatsappShareText = translate(showHindiText ? 'referAndEarn.inviteFriendsWhatsappHi' : 'referAndEarn.inviteFriendsWhatsapp')
  const referMessage = translate(showHindiText ? 'inviteAndEarn.referRAFFooterMessageHi' : 'inviteAndEarn.referRAFFooterMessage')
  const rafShareImage = showHindiText ? base64WhatsappHindi : base64Whatsapp

  const onSharePress = () => {
    try {
      onShare(store, referMessage, true, SHARE_FROM.FOOTER_BUTTONS)
      trackEventCleverTap(
        TRACK_EVENTS.RAF_MORE_OPTIONS,
        store.AuthStore,
        { screenName: store.NavigationState.currentRouteName || '' },
        true,
        true
      )
    } catch (error) {}
  }
  const onWhatsappPress = () => {
    try {
      if (isWhatsappInstalled) {
        onWhatsAppShare(store, referMessage, rafShareImage, null)
        trackEventCleverTap(
          TRACK_EVENTS.RAF_WHATSAPP,
          store.AuthStore,
          { screenName: store.NavigationState.currentRouteName || '' },
          true,
          true
        )
      } else {
        onSharePress()
      }
    } catch (error) {}
  }

  if (!referralCode) {
    return null
  }

  return (
    <CustomView style={[style, styles.BottomButtons]}>
      <CustomPressable testID={RAF_PLOTLINE_TEST_ID.FOOTER_SHARE} style={styles.ShareButton} onPress={onSharePress}>
        <CustomImage source={images.image_blue_share} height={24} width={24} />
      </CustomPressable>
      <CustomPressable testID={RAF_PLOTLINE_TEST_ID.FOOTER_WHATSAPP} style={styles.WhatsAppButton} onPress={onWhatsappPress}>
        <CustomImage source={images.image_whatsapp} height={24} width={24} />
        <CustomFastText style={styles.WhatsappText}>{whatsappShareText}</CustomFastText>
      </CustomPressable>
    </CustomView>
  )
})
