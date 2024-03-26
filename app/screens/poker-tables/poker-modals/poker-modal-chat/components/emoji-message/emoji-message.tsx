import React, { memo } from 'react'
import { View } from 'react-native'
import { CustomImage, CustomText } from '@components'

import { styles } from '../chat-item/chat-item.style'
import { EmojiMessageProps } from './emoji-message.props'
import { UserInfoEmojiPreset } from '../../../poker-modal-user-info/poker-modal-user-info.presets'
import { Timestamp } from '../timestamp/timestamp'

const EmojiMessageComponent = memo((props: EmojiMessageProps) => {
  const { timestamp, isSelf, message, usernameColor, username } = props

  const emoji = UserInfoEmojiPreset?.emojis.find(emoji => Number(emoji.id) === Number(message))
  if (emoji && emoji.image) {
    return (
      <View style={[styles.BalloonOpponent, isSelf && styles.BalloonSelf, styles.BalloonOpponentEmoji, isSelf && styles.BalloonSelfEmoji]}>
        <CustomText style={[styles.UsernameText, !isSelf && { color: usernameColor }]}>{isSelf ? 'You' : username}</CustomText>
        <CustomImage source={emoji.image} resizeMode={'contain'} style={styles.Emoji} />
        <Timestamp timestamp={timestamp} />
      </View>
    )
  }
  return null
})

export const EmojiMessage = memo(EmojiMessageComponent)
