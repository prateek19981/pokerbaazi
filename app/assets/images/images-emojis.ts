import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@components'
import { STATIC_IMAGE_CONFIG_BASE_URL } from '@assets'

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

  // Coin Emojis
  'emoji_image_48',
  'emoji_image_49',
  'emoji_image_50',
  'emoji_image_51',
  'emoji_image_52',
  'emoji_image_53',

  'emoji_image_54',
  'emoji_image_55',

  // AIC Emojis
  'emoji_image_1001',
  'emoji_image_1002',
  'emoji_image_1003',
  'emoji_image_1004',
  'emoji_image_1005',
  'emoji_image_1006',
  'emoji_image_1007',
  'emoji_image_1008',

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
  'emoji_image_117',
  'emoji_image_118',
  'emoji_image_200',

  // AIC Throwables
  'emoji_image_2001',
  'emoji_image_2002',
  'emoji_image_2003',
  'emoji_image_2004',
  'emoji_image_2005',
  'emoji_image_2006',

  'emoji_image_99998',
  'emoji_image_99999',

  'emoji_image_new_tag'
] as const

export type EmojiImageType = typeof AllEmojiImages[number]

const getEmojiResource = (key: EmojiImageType): CustomImageSource => {
  switch (key) {
    case 'emoji_image_0': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-0.webp`)
    case 'emoji_image_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1.webp`)
    case 'emoji_image_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2.webp`)
    case 'emoji_image_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-3.webp`)
    case 'emoji_image_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-4.webp`)
    case 'emoji_image_5': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-5.webp`)
    case 'emoji_image_6': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-6.webp`)
    case 'emoji_image_7': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-7.webp`)
    case 'emoji_image_8': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-8.webp`)
    case 'emoji_image_9': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-9.webp`)
    case 'emoji_image_10': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-10.webp`)
    case 'emoji_image_11': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-11.webp`)
    case 'emoji_image_12': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-12.webp`)
    case 'emoji_image_13': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-13.webp`)
    case 'emoji_image_14': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-14.webp`)
    case 'emoji_image_16': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-16.webp`)
    case 'emoji_image_17': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-17.webp`)
    case 'emoji_image_18': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-18.webp`)
    case 'emoji_image_19': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-19.webp`)
    case 'emoji_image_20': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-20.webp`)
    case 'emoji_image_21': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-21.webp`)
    case 'emoji_image_22': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-22.webp`)
    case 'emoji_image_23': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-23.webp`)
    case 'emoji_image_24': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-24.webp`)
    case 'emoji_image_25': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-25.webp`)
    case 'emoji_image_26': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-26.webp`)
    case 'emoji_image_31': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-31.webp`)
    case 'emoji_image_33': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-33.webp`)
    case 'emoji_image_34': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-34.webp`)
    case 'emoji_image_35': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-35.webp`)
    case 'emoji_image_36': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-36.webp`)
    case 'emoji_image_37': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-37.webp`)
    case 'emoji_image_38': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-38.webp`)
    case 'emoji_image_39': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-39.webp`)
    case 'emoji_image_40': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-40.webp`)
    case 'emoji_image_41': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-41.webp`)
    case 'emoji_image_42': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-42.webp`)
    case 'emoji_image_43': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-43.webp`)
    case 'emoji_image_44': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-44.webp`)
    case 'emoji_image_45': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-45.webp`)
    case 'emoji_image_46': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-46.webp`)
    case 'emoji_image_47': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-47.webp`)

    // Coin Emojis
    case 'emoji_image_48': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-48.webp`)
    case 'emoji_image_49': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-49.webp`)
    case 'emoji_image_50': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-50.webp`)
    case 'emoji_image_51': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-51.webp`)
    case 'emoji_image_52': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-52.webp`)
    case 'emoji_image_53': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-53.webp`)

    case 'emoji_image_54': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-54.webp`)
    case 'emoji_image_55': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-55.webp`)

    // AIC Emojis
    case 'emoji_image_1001': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1001.webp`)
    case 'emoji_image_1002': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1002.webp`)
    case 'emoji_image_1003': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1003.webp`)
    case 'emoji_image_1004': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1004.webp`)
    case 'emoji_image_1005': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1005.webp`)
    case 'emoji_image_1006': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1006.webp`)
    case 'emoji_image_1007': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1007.webp`)
    case 'emoji_image_1008': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-1008.webp`)

    case 'emoji_image_100': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-100.webp`)
    case 'emoji_image_101': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-101.webp`)
    case 'emoji_image_102': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-102.webp`)
    case 'emoji_image_103': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-103.webp`)
    case 'emoji_image_104': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-104.webp`)
    case 'emoji_image_105': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-105.webp`)
    case 'emoji_image_106': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-106.webp`)
    case 'emoji_image_107': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-107.webp`)
    case 'emoji_image_108': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-108.webp`)
    case 'emoji_image_109': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-109.webp`)
    case 'emoji_image_110': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-110.webp`)
    case 'emoji_image_111': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-111.webp`)
    case 'emoji_image_112': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-112.webp`)
    case 'emoji_image_113': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-113.webp`)
    case 'emoji_image_114': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-114.webp`)
    case 'emoji_image_115': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-115.webp`)
    case 'emoji_image_116': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-116.webp`)
    case 'emoji_image_117': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-117.webp`)
    case 'emoji_image_118': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-118.webp`)

    case 'emoji_image_200': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-200.webp`)

    // AIC Throwables
    case 'emoji_image_2001': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2001.webp`)
    case 'emoji_image_2002': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2002.webp`)
    case 'emoji_image_2003': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2003.webp`)
    case 'emoji_image_2004': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2004.webp`)
    case 'emoji_image_2005': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2005.webp`)
    case 'emoji_image_2006': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-2006.webp`)

    case 'emoji_image_99998': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-99998.webp`)
    case 'emoji_image_99999': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-99999.webp`)

    case 'emoji_image_new_tag': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/emoji-images/emoji-image-new-tag.webp`)
  }
}

const EmojiImageMap = {}

export const getEmojiImage = (key: EmojiImageType): CustomImageSource => {
  if (!EmojiImageMap[key]) {
    EmojiImageMap[key] = getEmojiResource(key)
  }
  return EmojiImageMap[key]
}

export interface IEmojiPreset {
  image: EmojiImageType
  id: number
  count: number
}

interface IUserInfoEmojiPreset {
  emojis: IEmojiPreset[]
  throwingObjects: IEmojiPreset[]
  tutorialThrowObjects: IEmojiPreset[]
}

export const EmojiPreset: IUserInfoEmojiPreset = {
  emojis: [
    { image: 'emoji_image_0', id: 0, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1', id: 1, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2', id: 2, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_3', id: 3, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_4', id: 4, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_5', id: 5, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_6', id: 6, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_7', id: 7, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_8', id: 8, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_9', id: 9, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_10', id: 10, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_11', id: 11, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_12', id: 12, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_13', id: 13, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_14', id: 14, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_16', id: 16, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_17', id: 17, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_18', id: 18, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_19', id: 19, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_20', id: 20, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_21', id: 21, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_22', id: 22, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_23', id: 23, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_24', id: 24, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_25', id: 25, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_26', id: 26, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_31', id: 31, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_33', id: 33, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_34', id: 34, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_35', id: 35, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_36', id: 36, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_37', id: 37, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_38', id: 38, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_39', id: 39, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_40', id: 40, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_41', id: 41, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_42', id: 42, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_43', id: 43, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_44', id: 44, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_45', id: 45, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_46', id: 46, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_47', id: 47, count: 0 } as IEmojiPreset,

    // Coin Emojis
    { image: 'emoji_image_48', id: 48, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_49', id: 49, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_50', id: 50, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_51', id: 51, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_52', id: 52, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_53', id: 53, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_54', id: 54, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_55', id: 55, count: 0 } as IEmojiPreset,

    // AIC Emojis
    { image: 'emoji_image_1001', id: 1001, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1002', id: 1002, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1003', id: 1003, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1004', id: 1004, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1005', id: 1005, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1006', id: 1006, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1007', id: 1007, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_1008', id: 1008, count: 0 } as IEmojiPreset,

    { image: 'emoji_image_99998', id: 99998, count: 0 } as IEmojiPreset
  ],
  throwingObjects: [
    { image: 'emoji_image_113', id: 113, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_114', id: 114, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_100', id: 100, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_101', id: 101, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_102', id: 102, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_103', id: 103, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_104', id: 104, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_105', id: 105, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_106', id: 106, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_107', id: 107, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_108', id: 108, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_109', id: 109, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_110', id: 110, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_111', id: 111, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_112', id: 112, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_115', id: 115, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_116', id: 116, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_117', id: 117, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_118', id: 118, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_200', id: 200, count: 0 } as IEmojiPreset,

    // AIC Throwables
    { image: 'emoji_image_2001', id: 2001, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2002', id: 2002, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2003', id: 2003, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2004', id: 2004, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2005', id: 2005, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_2006', id: 2006, count: 0 } as IEmojiPreset,

    { image: 'emoji_image_99999', id: 99999, count: 0 } as IEmojiPreset
  ],
  tutorialThrowObjects: [
    { image: 'emoji_image_103', id: 103, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_100', id: 100, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_101', id: 101, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_102', id: 102, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_104', id: 104, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_105', id: 105, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_106', id: 106, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_107', id: 107, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_108', id: 108, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_109', id: 109, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_110', id: 110, count: 0 } as IEmojiPreset,
    { image: 'emoji_image_111', id: 111, count: 0 } as IEmojiPreset
  ]
}
