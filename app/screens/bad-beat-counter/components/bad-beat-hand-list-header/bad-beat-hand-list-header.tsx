import { CustomImage, CustomVideo, ResizeMode } from '@components'
import { images } from '@utils'
import React from 'react'
import { Pressable, View } from 'react-native'
import { styles } from './bad-beat-hand-list-header.styles'
import HeaderAnimation from '../../assets/list_header_animation.mp4'

export type BadBeatType = 'given' | 'received'

interface BadBeatHandListHeaderProps {
  onGivenPress?: () => void
  onReceivedPress?: () => void
  selected: BadBeatType
}

export const BadBeatHandListHeader: React.FC<BadBeatHandListHeaderProps> = ({ onGivenPress, onReceivedPress, selected = 'given' }) => {
  const isGivenSelected = selected === 'given'
  const receivedImage = !isGivenSelected ? 'image_bad_beat_received_sel' : 'image_bad_beat_received_unsel'
  const givenImage = isGivenSelected ? 'image_bad_beat_given_sel' : 'image_bad_beat_given_unsel'

  const givenImageStyle = isGivenSelected ? styles.ImageSel : styles.Image
  const receivedImageStyle = !isGivenSelected ? styles.ImageSel : styles.Image

  return (
    <View style={styles.Main}>
      <CustomVideo playInBackground={true} useTextureView={false} disableFocus={true} resizeMode={ResizeMode.COVER} source={HeaderAnimation} shouldPlay isLooping style={styles.VideoPlayer} sendVideoProgressEvent={false} />
      <Pressable style={styles.ImageContainer} onPress={onGivenPress}>
        <CustomImage resizeMode="contain" source={images[givenImage]} style={givenImageStyle} />
      </Pressable>
      <Pressable style={styles.ImageContainer} onPress={onReceivedPress}>
        <CustomImage resizeMode="contain" source={images[receivedImage]} style={receivedImageStyle} />
      </Pressable>
    </View>
  )
}
