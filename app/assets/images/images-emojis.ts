import { getSource } from '@baazi-games/rn-utils-images'

export const AllEmojiImages = [
  'emoji_image_0',
  'emoji_image_1',
  'emoji_image_2',
  'emoji_image_3',
  'emoji_image_4',
  'emoji_image_5',
  'emoji_image_6',
  'emoji_image_7',
  'emoji_image_8',
  'emoji_image_9',
  'emoji_image_10',
  'emoji_image_11',
  'emoji_image_12',
  'emoji_image_13',
  'emoji_image_14',
  'emoji_image_16',
  'emoji_image_17',
  'emoji_image_18',
  'emoji_image_19',
  'emoji_image_20',
  'emoji_image_21',
  'emoji_image_22',
  'emoji_image_23',
  'emoji_image_24',
  'emoji_image_25',
  'emoji_image_26',
  'emoji_image_31',
  'emoji_image_33',
  'emoji_image_34',
  'emoji_image_35',
  'emoji_image_36',
  'emoji_image_37',
  'emoji_image_38',
  'emoji_image_39',
  'emoji_image_40',
  'emoji_image_41',
  'emoji_image_42',
  'emoji_image_43',
  'emoji_image_44',
  'emoji_image_45',
  'emoji_image_46',
  'emoji_image_47',
  'emoji_image_100',
  'emoji_image_101',
  'emoji_image_102',
  'emoji_image_103',
  'emoji_image_104',
  'emoji_image_105',
  'emoji_image_106',
  'emoji_image_107',
  'emoji_image_108',
  'emoji_image_109',
  'emoji_image_110',
  'emoji_image_111',
  'emoji_image_112',
  'emoji_image_113',
  'emoji_image_114',
  'emoji_image_115',
  'emoji_image_116',
  'emoji_image_200',
  'emoji_image_new_tag'
] as const

export type EmojiImageType = typeof AllEmojiImages[number]

const getEmojiResource = (key: EmojiImageType) => {
  switch (key) {
    case 'emoji_image_0': return getSource(require('./emoji-images/emoji-image-0.webp'))
    case 'emoji_image_1': return getSource(require('./emoji-images/emoji-image-1.webp'))
    case 'emoji_image_2': return getSource(require('./emoji-images/emoji-image-2.webp'))
    case 'emoji_image_3': return getSource(require('./emoji-images/emoji-image-3.webp'))
    case 'emoji_image_4': return getSource(require('./emoji-images/emoji-image-4.webp'))
    case 'emoji_image_5': return getSource(require('./emoji-images/emoji-image-5.webp'))
    case 'emoji_image_6': return getSource(require('./emoji-images/emoji-image-6.webp'))
    case 'emoji_image_7': return getSource(require('./emoji-images/emoji-image-7.webp'))
    case 'emoji_image_8': return getSource(require('./emoji-images/emoji-image-8.webp'))
    case 'emoji_image_9': return getSource(require('./emoji-images/emoji-image-9.webp'))
    case 'emoji_image_10': return getSource(require('./emoji-images/emoji-image-10.webp'))
    case 'emoji_image_11': return getSource(require('./emoji-images/emoji-image-11.webp'))
    case 'emoji_image_12': return getSource(require('./emoji-images/emoji-image-12.webp'))
    case 'emoji_image_13': return getSource(require('./emoji-images/emoji-image-13.webp'))
    case 'emoji_image_14': return getSource(require('./emoji-images/emoji-image-14.webp'))
    case 'emoji_image_16': return getSource(require('./emoji-images/emoji-image-16.webp'))
    case 'emoji_image_17': return getSource(require('./emoji-images/emoji-image-17.webp'))
    case 'emoji_image_18': return getSource(require('./emoji-images/emoji-image-18.webp'))
    case 'emoji_image_19': return getSource(require('./emoji-images/emoji-image-19.webp'))
    case 'emoji_image_20': return getSource(require('./emoji-images/emoji-image-20.webp'))
    case 'emoji_image_21': return getSource(require('./emoji-images/emoji-image-21.webp'))
    case 'emoji_image_22': return getSource(require('./emoji-images/emoji-image-22.webp'))
    case 'emoji_image_23': return getSource(require('./emoji-images/emoji-image-23.webp'))
    case 'emoji_image_24': return getSource(require('./emoji-images/emoji-image-24.webp'))
    case 'emoji_image_25': return getSource(require('./emoji-images/emoji-image-25.webp'))
    case 'emoji_image_26': return getSource(require('./emoji-images/emoji-image-26.webp'))
    case 'emoji_image_31': return getSource(require('./emoji-images/emoji-image-31.webp'))
    case 'emoji_image_33': return getSource(require('./emoji-images/emoji-image-33.webp'))
    case 'emoji_image_34': return getSource(require('./emoji-images/emoji-image-34.webp'))
    case 'emoji_image_35': return getSource(require('./emoji-images/emoji-image-35.webp'))
    case 'emoji_image_36': return getSource(require('./emoji-images/emoji-image-36.webp'))
    case 'emoji_image_37': return getSource(require('./emoji-images/emoji-image-37.webp'))
    case 'emoji_image_38': return getSource(require('./emoji-images/emoji-image-38.webp'))
    case 'emoji_image_39': return getSource(require('./emoji-images/emoji-image-39.webp'))
    case 'emoji_image_40': return getSource(require('./emoji-images/emoji-image-40.webp'))
    case 'emoji_image_41': return getSource(require('./emoji-images/emoji-image-41.webp'))
    case 'emoji_image_42': return getSource(require('./emoji-images/emoji-image-42.webp'))
    case 'emoji_image_43': return getSource(require('./emoji-images/emoji-image-43.webp'))
    case 'emoji_image_44': return getSource(require('./emoji-images/emoji-image-44.webp'))
    case 'emoji_image_45': return getSource(require('./emoji-images/emoji-image-45.webp'))
    case 'emoji_image_46': return getSource(require('./emoji-images/emoji-image-46.webp'))
    case 'emoji_image_47': return getSource(require('./emoji-images/emoji-image-47.webp'))

    case 'emoji_image_100': return getSource(require('./emoji-images/emoji-image-100.webp'))
    case 'emoji_image_101': return getSource(require('./emoji-images/emoji-image-101.webp'))
    case 'emoji_image_102': return getSource(require('./emoji-images/emoji-image-102.webp'))
    case 'emoji_image_103': return getSource(require('./emoji-images/emoji-image-103.webp'))
    case 'emoji_image_104': return getSource(require('./emoji-images/emoji-image-104.webp'))
    case 'emoji_image_105': return getSource(require('./emoji-images/emoji-image-105.webp'))
    case 'emoji_image_106': return getSource(require('./emoji-images/emoji-image-106.webp'))
    case 'emoji_image_107': return getSource(require('./emoji-images/emoji-image-107.webp'))
    case 'emoji_image_108': return getSource(require('./emoji-images/emoji-image-108.webp'))
    case 'emoji_image_109': return getSource(require('./emoji-images/emoji-image-109.webp'))
    case 'emoji_image_110': return getSource(require('./emoji-images/emoji-image-110.webp'))
    case 'emoji_image_111': return getSource(require('./emoji-images/emoji-image-111.webp'))
    case 'emoji_image_112': return getSource(require('./emoji-images/emoji-image-112.webp'))
    case 'emoji_image_113': return getSource(require('./emoji-images/emoji-image-113.webp'))
    case 'emoji_image_114': return getSource(require('./emoji-images/emoji-image-114.webp'))
    case 'emoji_image_115': return getSource(require('./emoji-images/emoji-image-115.webp'))
    case 'emoji_image_116': return getSource(require('./emoji-images/emoji-image-116.webp'))

    case 'emoji_image_200': return getSource(require('./emoji-images/emoji-image-200.webp'))

    case 'emoji_image_new_tag': return getSource(require('./emoji-images/emoji-image-new-tag.webp'))

    default:
      return null
  }
}

const EmojiImageMap = {}

export const getEmojiImage = (key: EmojiImageType) => {
  if (!EmojiImageMap[key]) {
    EmojiImageMap[key] = getEmojiResource(key)
  }
  return EmojiImageMap[key]
}

interface IEmojiPreset {
  image: EmojiImageType
  id: number
}

interface IUserInfoEmojiPreset {
  emojis: IEmojiPreset[]
  throwingObjects: IEmojiPreset[]
  tutorialThrowObjects: IEmojiPreset[]
}

export const EmojiPreset: IUserInfoEmojiPreset = {
  emojis: [
    { image: 'emoji_image_0', id: 0 } as IEmojiPreset,
    { image: 'emoji_image_1', id: 1 } as IEmojiPreset,
    { image: 'emoji_image_2', id: 2 } as IEmojiPreset,
    { image: 'emoji_image_3', id: 3 } as IEmojiPreset,
    { image: 'emoji_image_4', id: 4 } as IEmojiPreset,
    { image: 'emoji_image_5', id: 5 } as IEmojiPreset,
    { image: 'emoji_image_6', id: 6 } as IEmojiPreset,
    { image: 'emoji_image_7', id: 7 } as IEmojiPreset,
    { image: 'emoji_image_8', id: 8 } as IEmojiPreset,
    { image: 'emoji_image_9', id: 9 } as IEmojiPreset,
    { image: 'emoji_image_10', id: 10 } as IEmojiPreset,
    { image: 'emoji_image_11', id: 11 } as IEmojiPreset,
    { image: 'emoji_image_12', id: 12 } as IEmojiPreset,
    { image: 'emoji_image_13', id: 13 } as IEmojiPreset,
    { image: 'emoji_image_14', id: 14 } as IEmojiPreset,
    { image: 'emoji_image_16', id: 16 } as IEmojiPreset,
    { image: 'emoji_image_17', id: 17 } as IEmojiPreset,
    { image: 'emoji_image_18', id: 18 } as IEmojiPreset,
    { image: 'emoji_image_19', id: 19 } as IEmojiPreset,
    { image: 'emoji_image_20', id: 20 } as IEmojiPreset,
    { image: 'emoji_image_21', id: 21 } as IEmojiPreset,
    { image: 'emoji_image_22', id: 22 } as IEmojiPreset,
    { image: 'emoji_image_23', id: 23 } as IEmojiPreset,
    { image: 'emoji_image_24', id: 24 } as IEmojiPreset,
    { image: 'emoji_image_25', id: 25 } as IEmojiPreset,
    { image: 'emoji_image_26', id: 26 } as IEmojiPreset,
    { image: 'emoji_image_31', id: 31 } as IEmojiPreset,
    { image: 'emoji_image_33', id: 33 } as IEmojiPreset,
    { image: 'emoji_image_34', id: 34 } as IEmojiPreset,
    { image: 'emoji_image_35', id: 35 } as IEmojiPreset,
    { image: 'emoji_image_36', id: 36 } as IEmojiPreset,
    { image: 'emoji_image_37', id: 37 } as IEmojiPreset,
    { image: 'emoji_image_38', id: 38 } as IEmojiPreset,
    { image: 'emoji_image_39', id: 39 } as IEmojiPreset,
    { image: 'emoji_image_40', id: 40 } as IEmojiPreset,
    { image: 'emoji_image_41', id: 41 } as IEmojiPreset,
    { image: 'emoji_image_42', id: 42 } as IEmojiPreset,
    { image: 'emoji_image_43', id: 43 } as IEmojiPreset,
    { image: 'emoji_image_44', id: 44 } as IEmojiPreset,
    { image: 'emoji_image_45', id: 45 } as IEmojiPreset,
    { image: 'emoji_image_46', id: 46 } as IEmojiPreset,
    { image: 'emoji_image_47', id: 47 } as IEmojiPreset
  ],
  throwingObjects: [
    { image: 'emoji_image_113', id: 113 } as IEmojiPreset,
    { image: 'emoji_image_114', id: 114 } as IEmojiPreset,
    { image: 'emoji_image_100', id: 100 } as IEmojiPreset,
    { image: 'emoji_image_101', id: 101 } as IEmojiPreset,
    { image: 'emoji_image_102', id: 102 } as IEmojiPreset,
    { image: 'emoji_image_103', id: 103 } as IEmojiPreset,
    { image: 'emoji_image_104', id: 104 } as IEmojiPreset,
    { image: 'emoji_image_105', id: 105 } as IEmojiPreset,
    { image: 'emoji_image_106', id: 106 } as IEmojiPreset,
    { image: 'emoji_image_107', id: 107 } as IEmojiPreset,
    { image: 'emoji_image_108', id: 108 } as IEmojiPreset,
    { image: 'emoji_image_109', id: 109 } as IEmojiPreset,
    { image: 'emoji_image_110', id: 110 } as IEmojiPreset,
    { image: 'emoji_image_111', id: 111 } as IEmojiPreset,
    { image: 'emoji_image_112', id: 112 } as IEmojiPreset,
    { image: 'emoji_image_115', id: 115 } as IEmojiPreset,
    { image: 'emoji_image_116', id: 116 } as IEmojiPreset,
    { image: 'emoji_image_200', id: 200 } as IEmojiPreset,
  ],
  tutorialThrowObjects: [
    { image: 'emoji_image_103', id: 103 } as IEmojiPreset,
    { image: 'emoji_image_100', id: 100 } as IEmojiPreset,
    { image: 'emoji_image_101', id: 101 } as IEmojiPreset,
    { image: 'emoji_image_102', id: 102 } as IEmojiPreset,
    { image: 'emoji_image_104', id: 104 } as IEmojiPreset,
    { image: 'emoji_image_105', id: 105 } as IEmojiPreset,
    { image: 'emoji_image_106', id: 106 } as IEmojiPreset,
    { image: 'emoji_image_107', id: 107 } as IEmojiPreset,
    { image: 'emoji_image_108', id: 108 } as IEmojiPreset,
    { image: 'emoji_image_109', id: 109 } as IEmojiPreset,
    { image: 'emoji_image_110', id: 110 } as IEmojiPreset,
    { image: 'emoji_image_111', id: 111 } as IEmojiPreset,
  ]
}
