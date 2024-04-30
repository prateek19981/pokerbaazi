import { getSource } from '@baazi-games/rn-utils-images'

export const AllImages = [
  // BBC RunMeter Images
  'bbc_very_cold',
  'bbc_cold',
  'bbc_neutral',
  'bbc_hot',
  'bbc_very_hot',
  'bbc_given_bg',
  'bbc_received_bg',
  'bbc_circular_bg',

  'speedometer_needle',
  'down_triangle_filled',
  'shahid_cards_pb_logo',

  'rabbit_icon',
] as const
export type ImageType = typeof AllImages[number]

const getImageResource = (key: ImageType) => {
  switch (key) {
    case 'bbc_very_cold': return getSource(require('./bbc/run-meter-very-cold.webp'))
    case 'bbc_cold': return getSource(require('./bbc/run-meter-cold.webp'))
    case 'bbc_neutral': return getSource(require('./bbc/run-meter-neutral.webp'))
    case 'bbc_hot': return getSource(require('./bbc/run-meter-hot.webp'))
    case 'bbc_very_hot': return getSource(require('./bbc/run-meter-very-hot.webp'))
    case 'bbc_given_bg': return getSource(require('./bbc/bbc-given-bg.webp'))
    case 'bbc_received_bg': return getSource(require('./bbc/bbc-received-bg.webp'))
    case 'bbc_circular_bg': return getSource(require('./bbc/bbc-circular-bg.webp'))
    case 'down_triangle_filled': return getSource(require('./others/down-triangle-filled.webp'))
    case 'speedometer_needle': return getSource(require('./others/speedometer-needle.webp'))
    case 'shahid_cards_pb_logo': return getSource(require('./others/shahid-cards-pb-logo.webp'))
    case 'rabbit_icon': return getSource(require('./others/rabbit-icon.webp'))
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
