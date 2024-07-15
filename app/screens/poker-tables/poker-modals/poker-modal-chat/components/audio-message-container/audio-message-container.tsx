import React, { memo } from 'react'
import { View } from 'react-native'
import { images } from '@utils'
import { CircularProgress, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { styles } from './audio-message-container.style'
import { styles as chatItemStyles } from '../chat-item/chat-item.style'
import { AudioMessageContainerProps } from './audio-message-container.props'

export const AudioMessageContainer = memo((props: AudioMessageContainerProps) => {
  const {
    playing,
    onAudioClick,
    animatedCircularRef,
    voiceDuration,
  } = props

  return (
    <View style={chatItemStyles.RowCentred}>
      <CustomTouchableOpacity onPress={onAudioClick} style={styles.CircularWrapper}>
        <View style={styles.MusicControlButton}>
          <CustomImage
            source={playing ? images['image_pause_icon'] : images['image_play_icon']}
            style={styles.MusicControlIcon}
            contentFit={'contain'}
          />
        </View>
        <CircularProgress
          size={14}
          width={2}
          value={0}
          ref={animatedCircularRef}
          tintColor={colors.palette.orange}
          backgroundColor={colors.palette.whiteO1}
        />
      </CustomTouchableOpacity>
      <View style={styles.DurationContainer}>
        <CustomText style={styles.DurationText}>{voiceDuration}s</CustomText>
      </View>
    </View>
  )
})
