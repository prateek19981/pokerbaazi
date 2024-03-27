import { getImageSource, getRemoteSource } from './image.utils'
import { Device } from '@baazi-games/rn-utils-device'
import { config } from '@config'

const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

export const images = {
  image_desk_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-1.webp`),
  image_aof_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-aof-1.webp`),
  image_zoom_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-zoom-1.webp`),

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
