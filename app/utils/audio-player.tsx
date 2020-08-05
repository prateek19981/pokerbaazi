import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import { PushNotificationIOS } from 'react-native'

const assets: { [name: string]: Promise<void> | Asset } = {}
const sounds: Audio.Sound[] = []

const loadSound = async (
  id: string,
  source?: string | number
): Promise<void | Asset> => {
  if (assets[id]) {
    return assets[id]
  }
  const asset = Asset.fromModule(source)
  assets[id] = asset.downloadAsync().then(() => {
    assets[id] = asset
  }).catch(() => {
    delete assets[id]
  })
  return assets[id]
}

export const unloadSounds = async () => {
  const ids = Object.keys(assets)
  await Promise.all(
    sounds.map((sound) => sound.unloadAsync())
  )
  ids.map(id => {
    if (assets[id]) {
      delete assets[id]
    } else {
      console.log('Audio Not Found', id)
    }
  })
}

export const loadSounds = async (
  sounds: { [sound: string]: string | number },
) => {
  const names = Object.keys(sounds)
  await Promise.all(names.map(name => loadSound(name, sounds[name])))
}

export const playSound = async (name: string): Promise<Audio.Sound | void> => {
  try {
    if (assets[name]) {
      const sound: Audio.Sound = new Audio.Sound()
      await sound.loadAsync(assets[name] as Asset, { shouldPlay: true })
      sounds.push(sound)
      return sound
    } else {
      console.log('Audio Not Found', name)
    }
  } catch (error) {
    console.error(error)
  }
}
