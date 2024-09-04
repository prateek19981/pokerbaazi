import React, { JSX, useEffect } from 'react'
import { FlatList, View } from 'react-native'
import { styles } from './game-sounds.styles'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { AudioPlayer, sounds, SoundType } from '@utils'

const playSound = (soundName: SoundType): void => {
  AudioPlayer.playSound(soundName, true)
}

const GameSounds = Object.keys(sounds).map(key => ({ title: sounds[key].title, soundName: key as SoundType }))

export const GameSoundsStory = (): JSX.Element => {

  const renderItem = ({ item }): JSX.Element => (
    <CustomTouchableOpacity style={styles.SoundButton} debounceDelay={0} onPress={() => { playSound(item.soundName) }}>
      <CustomFastText style={styles.SoundText}>{item.title}</CustomFastText>
    </CustomTouchableOpacity>
  )

  useEffect(() => (): void => {
    GameSounds.forEach(sound => AudioPlayer.stopAudio(sound.soundName))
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
