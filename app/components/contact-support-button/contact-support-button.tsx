import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { deeplinkNavigate, Device, images, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CustomImage, CustomPressable } from '@components'
import { useStores } from '@models'

import { styles } from './contact-support-button.styles'

export const ContactSupportButton = observer(({ isCallEnabled = false }: any) => {
  const navigation = useNavigation()
  const store = useStores()

  const { isSupportCallAllowed } = store.UserStore

  const isCallAllowed = isCallEnabled && isSupportCallAllowed

  const onPress = useCallback(() => {
    if (isCallAllowed) {
      const { supportConfig } = store.AppStaticConfigStore
      const navigationItem = {
        redirectionType: REDIRECTION_TYPE.DIAL_NUMBER,
        redirectionParams: {
          redirectionUrl: supportConfig.supportCallNumber,
        },
      }
      deeplinkNavigate(navigation, navigationItem, store)
      trackEventCleverTap(TRACK_EVENTS.CALL_TO_HELP_BUTTON_CLICKED, store.AuthStore)
    } else {
      deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
      trackEventCleverTap(TRACK_EVENTS.CHAT_WITH_US_BUTTON_CLICKED, store.AuthStore)
    }
  }, [isCallAllowed])

  return (
    <>
      {store.AuthStore.userNickname && Device.isFull ? (
        <CustomPressable hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }} onPress={onPress} style={styles.SupportButtonContainer}>
          {
            isCallAllowed
              ? <CustomImage source={images.call_us_button} style={styles.CallUsImage} />
              : <CustomImage source={images.chat_with_us} style={styles.ChatWithUsImage} />
          }
        </CustomPressable>
      ) : null}
    </>
  )
})
