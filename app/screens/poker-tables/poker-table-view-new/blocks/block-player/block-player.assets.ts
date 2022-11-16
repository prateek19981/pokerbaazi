import { images } from '@utils'

export interface AvatarMap {
  [key: string]: any
}

export type AvatarType = '00' | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12' | '13' | '14' | '15' | '16' | '17' | '18' | '19' | '20' | '21' | '22' | '23' | '24' | '25'

export const blackout = images['image_player_blackout']

export const background = images['image_player_background']

export const avatars: AvatarMap = {
  // '00': images['image_avatar_0'],
  '01': images['image_avatar_1'],
  '02': images['image_avatar_2'],
  '03': images['image_avatar_3'],
  '04': images['image_avatar_4'],
  '05': images['image_avatar_5'],
  '06': images['image_avatar_6'],
  '07': images['image_avatar_7'],
  '08': images['image_avatar_8'],
  '09': images['image_avatar_9'],
  '10': images['image_avatar_10'],
  '11': images['image_avatar_11'],
  '12': images['image_avatar_12'],
  '13': images['image_avatar_13'],
  '14': images['image_avatar_14'],
  '15': images['image_avatar_15'],
  '16': images['image_avatar_16'],
  '17': images['image_avatar_17'],
  '18': images['image_avatar_18'],
  '19': images['image_avatar_19'],
  '20': images['image_avatar_20'],
  '21': images['image_avatar_21'],
  '22': images['image_avatar_22'],
  '23': images['image_avatar_23'],
  '24': images['image_avatar_24'],
  '25': images['image_avatar_25'],
  '26': images['image_avatar_26'],
  '27': images['image_avatar_27'],
  '28': images['image_avatar_28'],
  '29': images['image_avatar_29'],
  '30': images['image_avatar_30'],
  '31': images['image_avatar_31'],
  '32': images['image_avatar_32'],
}
