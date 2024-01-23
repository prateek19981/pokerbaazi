import { Platform } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { config } from '@config'

const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

const getImageSource = (image: any) => {
  if (['android', 'ios'].includes(Platform.OS)) {
    return image
  } else {
    return { uri: image }
  }
}

const getRemoteSource = (image) => ({ uri: image })

const cardImages = {
  image_deck_1_10c: getImageSource(require('./assets/deck/10C.webp')),
  image_deck_1_10d: getImageSource(require('./assets/deck/10D.webp')),
  image_deck_1_10h: getImageSource(require('./assets/deck/10H.webp')),
  image_deck_1_10s: getImageSource(require('./assets/deck/10S.webp')),
  image_deck_1_2c: getImageSource(require('./assets/deck/2C.webp')),
  image_deck_1_2d: getImageSource(require('./assets/deck/2D.webp')),
  image_deck_1_2h: getImageSource(require('./assets/deck/2H.webp')),
  image_deck_1_2s: getImageSource(require('./assets/deck/2S.webp')),
  image_deck_1_3c: getImageSource(require('./assets/deck/3C.webp')),
  image_deck_1_3d: getImageSource(require('./assets/deck/3D.webp')),
  image_deck_1_3h: getImageSource(require('./assets/deck/3H.webp')),
  image_deck_1_3s: getImageSource(require('./assets/deck/3S.webp')),
  image_deck_1_4c: getImageSource(require('./assets/deck/4C.webp')),
  image_deck_1_4d: getImageSource(require('./assets/deck/4D.webp')),
  image_deck_1_4h: getImageSource(require('./assets/deck/4H.webp')),
  image_deck_1_4s: getImageSource(require('./assets/deck/4S.webp')),
  image_deck_1_5c: getImageSource(require('./assets/deck/5C.webp')),
  image_deck_1_5d: getImageSource(require('./assets/deck/5D.webp')),
  image_deck_1_5h: getImageSource(require('./assets/deck/5H.webp')),
  image_deck_1_5s: getImageSource(require('./assets/deck/5S.webp')),
  image_deck_1_6c: getImageSource(require('./assets/deck/6C.webp')),
  image_deck_1_6d: getImageSource(require('./assets/deck/6D.webp')),
  image_deck_1_6h: getImageSource(require('./assets/deck/6H.webp')),
  image_deck_1_6s: getImageSource(require('./assets/deck/6S.webp')),
  image_deck_1_7c: getImageSource(require('./assets/deck/7C.webp')),
  image_deck_1_7d: getImageSource(require('./assets/deck/7D.webp')),
  image_deck_1_7h: getImageSource(require('./assets/deck/7H.webp')),
  image_deck_1_7s: getImageSource(require('./assets/deck/7S.webp')),
  image_deck_1_8c: getImageSource(require('./assets/deck/8C.webp')),
  image_deck_1_8d: getImageSource(require('./assets/deck/8D.webp')),
  image_deck_1_8h: getImageSource(require('./assets/deck/8H.webp')),
  image_deck_1_8s: getImageSource(require('./assets/deck/8S.webp')),
  image_deck_1_9c: getImageSource(require('./assets/deck/9C.webp')),
  image_deck_1_9d: getImageSource(require('./assets/deck/9D.webp')),
  image_deck_1_9h: getImageSource(require('./assets/deck/9H.webp')),
  image_deck_1_9s: getImageSource(require('./assets/deck/9S.webp')),
  image_deck_1_ac: getImageSource(require('./assets/deck/AC.webp')),
  image_deck_1_ad: getImageSource(require('./assets/deck/AD.webp')),
  image_deck_1_ah: getImageSource(require('./assets/deck/AH.webp')),
  image_deck_1_as: getImageSource(require('./assets/deck/AS.webp')),
  image_deck_1_jc: getImageSource(require('./assets/deck/JC.webp')),
  image_deck_1_jd: getImageSource(require('./assets/deck/JD.webp')),
  image_deck_1_jh: getImageSource(require('./assets/deck/JH.webp')),
  image_deck_1_js: getImageSource(require('./assets/deck/JS.webp')),
  image_deck_1_kc: getImageSource(require('./assets/deck/KC.webp')),
  image_deck_1_kd: getImageSource(require('./assets/deck/KD.webp')),
  image_deck_1_kh: getImageSource(require('./assets/deck/KH.webp')),
  image_deck_1_ks: getImageSource(require('./assets/deck/KS.webp')),
  image_deck_1_qc: getImageSource(require('./assets/deck/QC.webp')),
  image_deck_1_qd: getImageSource(require('./assets/deck/QD.webp')),
  image_deck_1_qh: getImageSource(require('./assets/deck/QH.webp')),
  image_deck_1_qs: getImageSource(require('./assets/deck/QS.webp')),
  image_back_1: getImageSource(require('./assets/back-1.webp')),
  image_deck_1_fan_2: getImageSource(require('./assets/fan/fan-2.webp')),
  image_deck_1_fan_3: getImageSource(require('./assets/fan/fan-3.webp')),
  image_deck_1_fan_4: getImageSource(require('./assets/fan/fan-4.webp')),
  image_deck_1_fan_5: getImageSource(require('./assets/fan/fan-5.webp')),
  image_deck_1_fan_6: getImageSource(require('./assets/fan/fan-6.webp')),
}

export const images = {
  ...cardImages,
  image_desk_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-1.webp`),
  image_aof_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-aof-1.webp`),
  image_zoom_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-zoom-1.webp`),
  image_avatar_0: getImageSource(require('./assets/avatar/avatar-6.webp')),
  image_avatar_1: getImageSource(require('./assets/avatar/avatar-1.webp')),
  image_avatar_2: getImageSource(require('./assets/avatar/avatar-2.webp')),
  image_avatar_3: getImageSource(require('./assets/avatar/avatar-3.webp')),
  image_avatar_4: getImageSource(require('./assets/avatar/avatar-4.webp')),
  image_avatar_5: getImageSource(require('./assets/avatar/avatar-5.webp')),
  image_avatar_6: getImageSource(require('./assets/avatar/avatar-6.webp')),

  image_frame_avatar: getImageSource(require('../../views/replayer/hooks/blocks/block-player/assets/avatar-ring.webp')),
  image_divider: getImageSource(require('../../views/replayer/hooks/blocks/block-player/assets/divider.png')),
  image_player_blackout: getImageSource(require('../../views/replayer/hooks/blocks/block-player/assets/blackout.webp')),
  image_sitting_out: getImageSource(require('../../views/replayer/hooks/blocks/block-player/assets/sitting-out.png')),
  image_dealer_button: getImageSource(require('../../views/replayer/hooks/blocks/block-dealer/assets/dealer-button.png')),
  image_chip_default: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip.webp')),
  image_chip_blue: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip-blue.webp')),
  image_chip_maroon: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip-maroon.webp')),
  image_chip_green: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip-green.webp')),
  image_chip_purple: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip-purple.webp')),
  image_chip_yellow: getImageSource(require('../../views/replayer/hooks/blocks/block-bank-chips/assets/chip-yellow.webp')),
  image_rit_background: getImageSource(require('../../views/replayer/hooks/blocks/block-rit/assets/block-rit-background.png')),
  image_status_all_in: getImageSource(require('../../views/replayer/hooks/blocks/block-status/assets/all-in-triangle.webp')),

  // winner
  image_winner_top_glow: getImageSource(require('../../views/replayer/hooks/blocks/block-winner/assets/winner-top-glow.png')),
  image_winner_background: getImageSource(require('../../views/replayer/hooks/blocks/block-winner/assets/background.webp')),

  // hand player
  play: getImageSource(require('../../views/replayer/assets/play.webp')),
  pause: getImageSource(require('../../views/replayer/assets/pause.webp')),
  next: getImageSource(require('../../views/replayer/assets/next.webp')),
  previous: getImageSource(require('../../views/replayer/assets/previous.webp')),
  backward: getImageSource(require('../../views/replayer/assets/backward.webp')),
  forward: getImageSource(require('../../views/replayer/assets/forward.webp')),
  timer: getImageSource(require('../../views/replayer/hooks/blocks/block-player/assets/timing-spin.png')),
}
