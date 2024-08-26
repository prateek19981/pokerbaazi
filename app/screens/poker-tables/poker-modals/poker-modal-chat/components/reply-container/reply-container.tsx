import React, { memo } from 'react'
import { View } from 'react-native'
import { images } from '@utils'
import { CustomImage, CustomText } from '@components'
import { colors } from '@theme'
import { styles } from './reply-container.style'
import { styles as chatItemStyles } from '../chat-item/chat-item.style'

export interface ReplyContainerProps {
  isSelf: boolean
  replyMessage: string
  replyUsername: string
  replyMessageType: string
}

export const ReplyContainer = memo((props: ReplyContainerProps) => {
  const {
    isSelf,
    replyMessage,
    replyUsername,
    replyMessageType,
  } = props

  return (
    <View
      style={[
        styles.ReplyContainer,
        { backgroundColor: isSelf ? colors.palette.blue2D : colors.palette.grey1D },
      ]}
    >
      <View
        style={[
          styles.ReplyInnerContainer,
          { borderLeftColor: isSelf ? colors.palette.blue9D : colors.palette.white },
        ]}
      >
        <CustomText style={[styles.ReplyUserNameText, styles.GreyText]}>{replyUsername}</CustomText>
        <View style={[chatItemStyles.RowCentred, replyMessageType === 'AUDIO' && styles.AudioMessage]}>
          {replyMessageType === 'AUDIO' && (
            <CustomImage source={images['image_audio_note_small']} style={styles.AudioNoteSmallImg} />
          )}
          <CustomText numberOfLines={1} style={styles.ReplyMessageText}>
            {replyMessage}
          </CustomText>
        </View>
      </View>
    </View>
  )
})
