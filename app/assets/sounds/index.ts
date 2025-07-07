import { config } from '@config'

export const STATIC_AUDIO_CONFIG_BASE_URL = `${config.STATIC_ASSETS_BASE_URL}/assets/sounds`

export const SoundAssets = {
  /** Game */
  blindsUp: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/blinds-up.mp3` },
  notification1: { uri: `${STATIC_AUDIO_CONFIG_BASE_URL}/game/notification-1.mp3` }
}

export type SoundAsset = keyof typeof SoundAssets
