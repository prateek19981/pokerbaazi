import { getSource } from '@baazi-games/rn-utils-images'

export const OFCFantasyLetters = ['x', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const
export type OFCFantasyLettersType = typeof OFCFantasyLetters[number]

const OFCFantasyLettersMap = {}

const getOFCFantasyLetterImageResource = (key: OFCFantasyLettersType) => {
  switch (key) {
    case 'x':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-x.webp'))
    case '0':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-0.webp'))
    case '1':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-1.webp'))
    case '2':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-2.webp'))
    case '3':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-3.webp'))
    case '4':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-4.webp'))
    case '5':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-5.webp'))
    case '6':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-6.webp'))
    case '7':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-7.webp'))
    case '8':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-8.webp'))
    case '9':
      return getSource(require('./ofc/fantasy-badge/fantasy-badge-num-9.webp'))
    default:
      return null
  }
}

export const OFC_FANTASY_CHAR_RATIO = 17 / 18

export const getOFCFantasyCountImage = (key: OFCFantasyLettersType) => {
  if (!OFCFantasyLettersMap[key]) {
    OFCFantasyLettersMap[key] = getOFCFantasyLetterImageResource(key)
  }
  return OFCFantasyLettersMap[key]
}
