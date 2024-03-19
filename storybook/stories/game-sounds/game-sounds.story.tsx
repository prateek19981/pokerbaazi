import React, { useEffect } from 'react'
import { FlatList, View } from 'react-native'
import { styles } from './game-sounds.styles'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { AudioPlayer, sounds, SoundType } from '@utils'

const playSound = (soundName: SoundType) => {
  AudioPlayer.playSound(soundName, true)
}

const GameSounds = Object.keys(sounds).map(key => {
  return { title: sounds[key].title, soundName: key as SoundType }
})

export const GameSoundsStory = () => {

  const renderItem = ({ item }) => {
    return (
      <CustomTouchableOpacity style={styles.SoundButton} debounceDelay={0} onPress={() => { playSound(item.soundName) }}>
        <CustomFastText style={styles.SoundText}>{item.title}</CustomFastText>
      </CustomTouchableOpacity>
    )
  }

  useEffect(() => {
    return () => {
      GameSounds.forEach(sound => AudioPlayer.stopAudio(sound.soundName))
    }
  })

  return (
    <View style={styles.Container}>
      <FlatList
        data={GameSounds}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.ContentContainer}
        style={styles.ListContainer}
      />
    </View>
  )
}
