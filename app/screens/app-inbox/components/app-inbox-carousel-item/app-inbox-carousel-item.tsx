import React, { memo } from 'react'
import { View } from 'react-native'
import { APP_INBOX_MESSAGE_TYPE } from '@constants'
import { AppInboxCarouselItemProps } from '../../app-inbox.props'
import { styles } from './app-inbox-carousel-item.styles'
import { MessageMediaCarousel } from '../message-media-carousel'

export const AppInboxCarouselItem = memo((props: AppInboxCarouselItemProps) => {
  const {
    id,
    isRead = false,
    type = APP_INBOX_MESSAGE_TYPE.CAROUSEL,
    mediaData = []
  } = props.inboxCarouselItem

  return (
    <View style={styles.CardContainer}>
      <MessageMediaCarousel type={type} mediaData={mediaData} isRead={isRead} id={id} />
    </View>
  )
})
