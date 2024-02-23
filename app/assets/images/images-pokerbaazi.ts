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
  'button_light_blue',
  'heart_red_filled',
  'diamond_red_filled',
  'spade_black_filled',
  'club_black_filled',
  'fox_calm_greyscale',
  'fox_crying_greyscale',
  'shark_angry_greyscale',

  'rabbit_icon',

  // Poker Table
  'table_switch_active',
  'table_switch_active_ofc',
  'table_switch_normal',
  'table_switch_normal_ofc',

  // OFC Images
  'background_ofc_1',
  'ofc_foul_hand',
  'ofc_fantasy_screen_left',
  'ofc_fantasy_screen_right',
  'ofc_fantasy_screen_center',
  'image_fantasy_badge_shadow',
  'image_fantasy_badge_hand_history',
  'image_card_tracker_heart',
  'image_card_tracker_diamond',
  'image_card_tracker_spade',
  'image_card_tracker_club',
  'image_ofc_button_cross',
  'image_ofc_button_tick',
  'image_ofc_rewards',
  'ofc_game_card_regular',
  'ofc_game_card_progressive',
  'ofc_game_card_ultimate',
  'ofc_pineapple_logo',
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
    case 'button_light_blue': return getSource(require('./others/button-light-blue.webp'))
    case 'heart_red_filled': return getSource(require('./others/heart-red-filled.webp'))
    case 'diamond_red_filled': return getSource(require('./others/diamond-red-filled.webp'))
    case 'spade_black_filled': return getSource(require('./others/spade-black-filled.webp'))
    case 'club_black_filled': return getSource(require('./others/club-black-filled.webp'))
    case 'fox_calm_greyscale': return getSource(require('./others/fox-calm-greyscale.webp'))
    case 'fox_crying_greyscale': return getSource(require('./others/fox-crying-greyscale.webp'))
    case 'shark_angry_greyscale': return getSource(require('./others/shark-angry-greyscale.webp'))

    // Poker Table
    case 'table_switch_active': return getSource(require('./poker-table/table-switch-active.webp'))
    case 'table_switch_active_ofc': return getSource(require('./poker-table/table-switch-active-ofc.webp'))
    case 'table_switch_normal': return getSource(require('./poker-table/table-switch-normal.webp'))
    case 'table_switch_normal_ofc': return getSource(require('./poker-table/table-switch-normal-ofc.webp'))

    case 'background_ofc_1': return getSource(require('./ofc/background-ofc-1.webp'))
    case 'ofc_foul_hand': return getSource(require('./ofc/foul-hand.webp'))
    case 'ofc_fantasy_screen_left': return getSource(require('./ofc/fantasy-start-left-screen.webp'))
    case 'ofc_fantasy_screen_right': return getSource(require('./ofc/fantasy-start-right-screen.webp'))
    case 'ofc_fantasy_screen_center': return getSource(require('./ofc/fantasy-start-center-screen.webp'))
    case 'image_fantasy_badge_shadow': return getSource(require('./ofc/badge-shadow.webp'))
    case 'image_fantasy_badge_hand_history': return getSource(require('./ofc/fantasy-badge.webp'))
    case 'image_ofc_button_cross': return getSource(require('./others/cross-orange-filled-gradient.webp'))
    case 'image_ofc_button_tick': return getSource(require('./others/tick-yellow-filled-gradient.webp'))
    case 'image_ofc_rewards': return getSource(require('./others/ofc-rewards.webp'))
    case 'ofc_game_card_regular': return getSource(require('./ofc/ofc-game-card-regular.webp'))
    case 'ofc_game_card_progressive': return getSource(require('./ofc/ofc-game-card-progressive.webp'))
    case 'ofc_game_card_ultimate': return getSource(require('./ofc/ofc-game-card-ultimate.webp'))
    case 'ofc_pineapple_logo': return getSource(require('./ofc/ofc-pineapple-logo.webp'))
    default:
      return null
  }
}

const ImageMap = {}

export const getImage = (key: ImageType) => {
  if (!ImageMap[key]) {
    ImageMap[key] = getImageResource(key)
  }
  return ImageMap[key]
}
