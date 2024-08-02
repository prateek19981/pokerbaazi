import React from 'react'
import { observer } from 'mobx-react-lite'
import { CustomFastText, CustomImage, CustomPressable } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { styles } from './share-buttons-footer.styles'
import { translate } from '@translate'
import { View } from 'react-native'
import { useShare } from '../../hooks'
import { RAF_PLOTLINE_TEST_ID, RAF_SHARE_IMAGE, SHARE_FROM } from '@constants'

interface ShareButtonsFooterProps {
  style: any
  showHindiText: boolean
}

export const ShareButtonsFooter: React.FC<ShareButtonsFooterProps> = observer((props) => {
  const store = useStores()
  const {showHindiText, style} = props
  const { onShare, onWhatsAppShare, referralCode } = useShare()

  const whatsappShareText = translate(showHindiText ? `referAndEarn.inviteFriendsWhatsappHi` : `referAndEarn.inviteFriendsWhatsapp`)
  const referMessage = translate(showHindiText ? `inviteAndEarn.referRAFFooterMessageHi` : `inviteAndEarn.referRAFFooterMessage`)
  const rafShareImage = showHindiText ? RAF_SHARE_IMAGE.HI : RAF_SHARE_IMAGE.EN   

  if (!referralCode) { return null }
  return (
    <View style={[style, styles.BottomButtons ]}>
      <CustomPressable testID={RAF_PLOTLINE_TEST_ID.FOOTER_SHARE} style={styles.ShareButton} onPress={() => {
        onShare(store, referMessage, true, SHARE_FROM.FOOTER_BUTTONS)
        try {
          trackEventCleverTap(
            TRACK_EVENTS.RAF_MORE_OPTIONS,
            store.AuthStore,
            {
              screenName: store.NavigationState.currentRouteName || ""
            },
            true,
            true
          )
        } catch (error) {
        }
        }}>
        <CustomImage source={images.image_white_share} height={24} width={24} />
      </CustomPressable>
      <CustomPressable testID={RAF_PLOTLINE_TEST_ID.FOOTER_WHATSAPP} style={styles.WhatsAppButton} onPress={() => {
        onWhatsAppShare(store,referMessage,rafShareImage)
        try {
          trackEventCleverTap(
            TRACK_EVENTS.RAF_WHATSAPP,
            store.AuthStore,
            {
              screenName: store.NavigationState.currentRouteName || ""
            },
            true,
            true
          )
        } catch (error) {
        }
        }}>
        <CustomImage source={images.image_whatsapp} height={24} width={24} />
        <CustomFastText style={styles.WhatsappText}>{whatsappShareText}</CustomFastText>
      </CustomPressable>
    </View>
  )
})
