import React, { memo } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { REDIRECTION_TYPE, deeplinkNavigate } from '@utils'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { AppInboxSimpleItemProps } from '../../app-inbox.props'
import { styles } from './app-inbox-simple-item.styles'
import { MessageIcon } from '../message-icon'
import { MessageLinks } from '../message-links'
import { MessageMediaSimple } from '../message-media-simple'
import { CleverTap } from '@services'

export const AppInboxSimpleItem = memo((props: AppInboxSimpleItemProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const {
    titleText = '',
    messageText = '',
    mediaUrl = '',
    iconUrl = '',
    links = [],
    date = '',
    isRead = false,
    hasLink = false,
    hasUrl = false,
    navigationLink,
    id,
    type
  } = props?.inboxSimpleItem || {}

  const navigateAppInboxMessage = () => {
    if (!hasUrl) { return }

    const navigationItem = {
      redirectionType: REDIRECTION_TYPE.DEEPLINK,
      redirectionParams: {
        redirectionUrl: navigationLink
      }
    }
    CleverTap.pushInboxNotificationClicked(id)
    deeplinkNavigate(navigation, navigationItem, store)
  }

  return (
    <CustomTouchableOpacity style={isRead ? styles.CardContainerRead : styles.CardContainerUnread} onPress={navigateAppInboxMessage}>
      {!isRead ? <View style={styles.UnreadDot} /> : null}
      <MessageMediaSimple mediaUrl={mediaUrl} type={type} />
      <View style={styles.DetailsContainer}>
        <MessageIcon iconUrl={iconUrl} />
        <View style={styles.TitleMessageContainer}>
          <View style={styles.TitleDateContainer}>
            <CustomFastText style={styles.CardTitle}>{titleText}</CustomFastText>
            <View style={styles.DateContainer}>
              <CustomFastText style={styles.DateText}>{date}</CustomFastText>
            </View>
          </View>
          <CustomFastText style={styles.CardContent}>
            {messageText}
          </CustomFastText>
        </View>
      </View>
      <MessageLinks links={links} hasLink={hasLink} id={id} />
    </CustomTouchableOpacity>
  )
})
