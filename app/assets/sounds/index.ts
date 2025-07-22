import { config } from '@config'
import { ExpoAudioPlayer } from '@utils'

const STATIC_AUDIO_CONFIG_BASE_URL = `${config.STATIC_ASSETS_BASE_URL}/assets/sounds`

export const AllSoundAssets = [
  'blindsUp',
  'notification1',
  'itm',
  'bubblePhase',
  'ft'
] as const

export type SoundAssetType = (typeof AllSoundAssets)[number]

type TSoundAsset = { uri: string; preload: boolean }

type TSoundAssets = {
  [key in SoundAssetType]: TSoundAsset
}

export const SoundAssets: TSoundAssets = {
  /** Game */
  blindsUp: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/blinds-up.mp3`, preload: true },
  notification1: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/notification-1.mp3`, preload: true },
  itm: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/itm.mp3`, preload: false },
  bubblePhase: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/bubble-protection.mp3`, preload: false },
  ft: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/ft-animation.mp3`, preload: false }
}

export const preloadRemoteSounds = (): void => {
  Object.keys(SoundAssets).forEach((soundAsset: string) => {
    const soundObject: TSoundAsset = SoundAssets[soundAsset]
    if (soundObject?.preload && soundObject?.uri) {
      ExpoAudioPlayer.loadAndPlayRemote(soundObject.uri, false, false)
    }
  })
}
