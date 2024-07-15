import React, { memo } from 'react'
import { View } from 'react-native'
import { CustomImage, CustomText } from '@components'

import { styles } from '../chat-item/chat-item.style'
import { EmojiMessageProps } from './emoji-message.props'
import { Timestamp } from '../timestamp/timestamp'
import { EmojiPreset, getEmojiImage } from '@assets'

const EmojiMessageComponent = memo((props: EmojiMessageProps) => {
  const { timestamp, isSelf, message, usernameColor, username } = props

  const emoji = EmojiPreset?.emojis?.find(emoji => Number(emoji.id) === Number(message))
  if (emoji && emoji.image) {
    return (
      <View style={[styles.BalloonOpponent, isSelf && styles.BalloonSelf, styles.BalloonOpponentEmoji, isSelf && styles.BalloonSelfEmoji]}>
        <CustomText style={[styles.UsernameText, !isSelf && { color: usernameColor }]}>{isSelf ? 'You' : username}</CustomText>
        <CustomImage source={getEmojiImage(emoji.image)} contentFit={'contain'} style={styles.Emoji} />
        <Timestamp timestamp={timestamp} />
      </View>
    )
  }
  return null
})

export const EmojiMessage = memo(EmojiMessageComponent)
