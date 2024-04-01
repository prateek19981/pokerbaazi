import { getSource } from '@baazi-games/rn-utils-images'

export const AllImages = [
  // BBC RunMeter Images
  'image_run_meter_very_cold',
  'image_run_meter_cold',
  'image_run_meter_neutral',
  'image_run_meter_hot',
  'image_run_meter_very_hot',
  'image_bb_given',
  'image_bb_received',
  'image_run_meter_needle',
  'image_run_meter_circular_bg',
  'image_run_meter_circular_needle',
] as const
export type ImageType = typeof AllImages[number]

const getImageResource = (key: ImageType) => {
  switch (key) {
    case 'image_run_meter_very_cold': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-very-cold.webp'))
    case 'image_run_meter_cold': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-cold.webp'))
    case 'image_run_meter_neutral': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-neutral.webp'))
    case 'image_run_meter_hot': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-hot.webp'))
    case 'image_run_meter_very_hot': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-very-hot.webp'))
    case 'image_bb_given': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/bbc-game-given.webp'))
    case 'image_bb_received': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/bbc-game-received.webp'))
    case 'image_run_meter_needle': return getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/components/bbc/assets/run-meter-needle.webp'))
    case 'image_run_meter_circular_bg': return getSource(require('../../components/bad-beat-counter/run-meter/assets/run-meter-circular-bg.webp'))
    case 'image_run_meter_circular_needle': return getSource(require('../../components/bad-beat-counter/run-meter/assets/run-meter-circular-needle.webp'))
    default:
      return null
  }
}

const AvatarsImageMap = {}

export const getImage = (key: ImageType) => {
  if (!AvatarsImageMap[key]) {
    AvatarsImageMap[key] = getImageResource(key)
  }
  return AvatarsImageMap[key]
}
