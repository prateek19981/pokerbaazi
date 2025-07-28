import { config } from '@config'
import { ExpoAudioPlayer } from '@utils'

const STATIC_AUDIO_CONFIG_BASE_URL = `${config.STATIC_ASSETS_BASE_URL}/assets/sounds`

export const AllSoundAssets = [
  // Remote
  'blindsUp',
  'notification1',
  'itm',
  'bubblePhase',
  'ft',

  // Local
  'aicInvite',
  'trophyCabinetBgMusic',
  'trophyCabinetDropOnMetal',
  'trophyCabinetDropOnWooden',
  'trophyCabinetPicked'
] as const

export type SoundAssetType = (typeof AllSoundAssets)[number]

type TSoundAsset = { uri: string | number; preload: boolean }

type TSoundAssets = {
  [key in SoundAssetType]: TSoundAsset
}

export const RemoteSoundAssets = {
  /** Game */
  blindsUp: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/blinds-up.mp3`, preload: true },
  notification1: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/notification-1.mp3`, preload: true },
  itm: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/itm.mp3`, preload: false },
  bubblePhase: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/bubble-protection.mp3`, preload: false },
  ft: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/ft-animation.mp3`, preload: false }
}

export const LocalSoundAssets = {
  // AIC
  aicInvite: { uri: require('./aic-invite.mp3'), preload: false },

  // Trophy Cabinet
  trophyCabinetBgMusic: { uri: require('./trophy-cabinet-bg-music.mp3'), preload: false },
  trophyCabinetDropOnMetal: { uri: require('./trophy-cabinet-drop-on-metal.mp3'), preload: false },
  trophyCabinetDropOnWooden: { uri: require('./trophy-cabinet-dropped-on-wooden-cabinet.mp3'), preload: false },
  trophyCabinetPicked: { uri: require('./trophy-cabinet-picked.mp3'), preload: false }
}

export const SoundAssets: TSoundAssets = {
  ...RemoteSoundAssets,
  ...LocalSoundAssets
}

export const preloadRemoteSounds = (): void => {
  Object.values(RemoteSoundAssets).forEach((soundObject: TSoundAsset) => {
    if (soundObject?.preload && soundObject?.uri) {
      ExpoAudioPlayer.loadSound(soundObject.uri, false, false)
    }
  })
}
