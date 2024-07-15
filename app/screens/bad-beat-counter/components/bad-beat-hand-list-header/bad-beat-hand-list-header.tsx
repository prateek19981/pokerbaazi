import { CustomImage, CustomVideo, ResizeMode } from '@components'
import { images } from '@utils'
import React from 'react'
import { Pressable, View } from 'react-native'
import { styles } from './bad-beat-hand-list-header.styles'

export type BadBeatType = 'given' | 'received'

interface BadBeatHandListHeaderProps {
  onGivenPress?: () => void
  onReceivedPress?: () => void
  selected: BadBeatType
}

const uri = images.video_bad_beat_header_anim.uri

export const BadBeatHandListHeader: React.FC<BadBeatHandListHeaderProps> = ({ onGivenPress, onReceivedPress, selected = 'given' }) => {

  const isGivenSelected = selected === 'given'

  return (
    <View style={styles.Main}>
      <CustomVideo
        playInBackground={true}
        useTextureView={false}
        disableFocus={true}
        resizeMode={ResizeMode.COVER}
        source={{ uri }}
        shouldPlay
        isLooping
        style={styles.VideoPlayer}
        sendVideoProgressEvent={false}
      />
      <Pressable style={styles.ImageContainer} onPress={onGivenPress}>
        {isGivenSelected ? (
          <CustomImage key={'given-selected'} contentFit={'contain'} source={images.image_bad_beat_given_sel} style={styles.ImageSelected} />
        ) : (
          <CustomImage key={'given-unselected'} contentFit={'contain'} source={images.image_bad_beat_given_unsel} style={styles.Image} />
        )}
      </Pressable>
      <Pressable style={styles.ImageContainer} onPress={onReceivedPress}>
        {isGivenSelected ? (
          <CustomImage key={'given-selected'} contentFit={'contain'} source={images.image_bad_beat_received_unsel} style={styles.Image} />
        ) : (
          <CustomImage key={'given-unselected'} contentFit={'contain'} source={images.image_bad_beat_received_sel} style={styles.ImageSelected} />
        )}
      </Pressable>
    </View>
  )
}
