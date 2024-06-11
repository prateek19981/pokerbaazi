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
  'suit_club_green_filled',
  'suit_diamond_blue_filled',
  'suit_heart_red_filled',
  'suit_spade_black_filled',
  'fox_calm_greyscale',
  'fox_crying_greyscale',
  'shark_angry_greyscale',
  'play_white_outline',
  'info_white_outline',
  'gift_white_outline',
  'hand_history_white_outline',
  'rabbit_icon',
  'cancel_blue_solid',
  'verified_green',

  // Poker Table
  'table_switch_active',
  'table_switch_active_ofc',
  'table_switch_normal',
  'table_switch_normal_ofc',

  // OFC Images
  'background_ofc_1',
  'ofc_cell_badge_foul',
  'ofc_cell_badge_ready',
  'ofc_cell_badge_waiting_rebuy',
  'ofc_cell_badge_waiting_ready',
  'ofc_fantasy_screen_left',
  'ofc_fantasy_screen_right',
  'ofc_fantasy_screen_center',
  'ofc_fantasy_badge',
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
  'image_rupee_coin',
  'image_pineapple_card',
  'image_rupee_box',
  'image_emoji_thumbsup',
  'image_double_rupee',
  'image_ofc_micro',
  'image_ofc_low',
  'image_ofc_mid',
  'image_ofc_high',
  'image_ofc_vip',
  'image_ofc_nano',
  'image_ofc_right_arrow',
  'image_cash_money_rupee',
  'progress_value_bg',
  'ofc_expiry_time_bg',
  'chevron_left',
  'currency',
  'info',
  'lock',
  'money_med',
  'coin_balance',
  'no_data',
  'cash_money',
  'money_light_icon',
  'money_double',
  'note',
  'stars',
  'sparkling',
  'stopwatch',
  'upgraded',
  'blinds_icon',
  'image_cards_hand_history_ofp',
  'blinds_icon',

  // Legacy User Mobile Mandate
  'login_infographic_bg',
  'login_infographic_left',
  'login_infographic_right',
  'mobile_otp_infographic',

  'pineapple',
  'ofp_reward_block',
  'arrow_send'
] as const
export type ImageType = typeof AllImages[number]

const getImageResource = (key: ImageType) => {
  switch (key) {
    case 'bbc_very_cold':
      return getSource(require('./bbc/run-meter-very-cold.webp'))
    case 'bbc_cold':
      return getSource(require('./bbc/run-meter-cold.webp'))
    case 'bbc_neutral':
      return getSource(require('./bbc/run-meter-neutral.webp'))
    case 'bbc_hot':
      return getSource(require('./bbc/run-meter-hot.webp'))
    case 'bbc_very_hot':
      return getSource(require('./bbc/run-meter-very-hot.webp'))
    case 'bbc_given_bg':
      return getSource(require('./bbc/bbc-given-bg.webp'))
    case 'bbc_received_bg':
      return getSource(require('./bbc/bbc-received-bg.webp'))
    case 'bbc_circular_bg':
      return getSource(require('./bbc/bbc-circular-bg.webp'))
    case 'down_triangle_filled':
      return getSource(require('./others/down-triangle-filled.webp'))
    case 'speedometer_needle':
      return getSource(require('./others/speedometer-needle.webp'))
    case 'shahid_cards_pb_logo':
      return getSource(require('./others/shahid-cards-pb-logo.webp'))
    case 'rabbit_icon':
      return getSource(require('./others/rabbit-icon.webp'))
    case 'button_light_blue':
      return getSource(require('./others/button-light-blue.webp'))
    case 'suit_heart_red_filled':
      return getSource(require('./others/suit-heart-red-filled.webp'))
    case 'suit_diamond_blue_filled':
      return getSource(require('./others/suit-diamond-blue-filled.webp'))
    case 'suit_spade_black_filled':
      return getSource(require('./others/suit-spade-black-filled.webp'))
    case 'suit_club_green_filled':
      return getSource(require('./others/suit-club-green-filled.webp'))
    case 'fox_calm_greyscale':
      return getSource(require('./others/fox-calm-greyscale.webp'))
    case 'fox_crying_greyscale':
      return getSource(require('./others/fox-crying-greyscale.webp'))
    case 'shark_angry_greyscale':
      return getSource(require('./others/shark-angry-greyscale.webp'))
    case 'play_white_outline':
      return getSource(require('./others/play-white-outline.webp'))
    case 'info_white_outline':
      return getSource(require('./others/info-white-outline.webp'))
    case 'gift_white_outline':
      return getSource(require('./others/gift-white-outline.webp'))
    case 'hand_history_white_outline':
      return getSource(require('./others/hand-history-white-outline.webp'))
    case 'cancel_blue_solid': return getSource(require('./others/cancel-blue-solid.webp'))
    case 'verified_green': return getSource(require('./others/verified-green.webp'))

    // Poker Table
    case 'table_switch_active':
      return getSource(require('./poker-table/table-switch-active.webp'))
    case 'table_switch_active_ofc':
      return getSource(require('./poker-table/table-switch-active-ofc.webp'))
    case 'table_switch_normal':
      return getSource(require('./poker-table/table-switch-normal.webp'))
    case 'table_switch_normal_ofc':
      return getSource(require('./poker-table/table-switch-normal-ofc.webp'))

    case 'background_ofc_1':
      return getSource(require('./ofc/background-ofc-1.webp'))
    case 'ofc_cell_badge_foul':
      return getSource(require('./ofc/ofc-cell-badge-foul.webp'))
    case 'ofc_cell_badge_ready':
      return getSource(require('./ofc/ofc-cell-badge-ready.webp'))
    case 'ofc_cell_badge_waiting_ready':
      return getSource(require('./ofc/ofc-cell-badge-waiting-ready.webp'))
    case 'ofc_cell_badge_waiting_rebuy':
      return getSource(require('./ofc/ofc-cell-badge-waiting-rebuy.webp'))
    case 'ofc_fantasy_screen_left':
      return getSource(require('./ofc/fantasy-start-left-screen.webp'))
    case 'ofc_fantasy_screen_right':
      return getSource(require('./ofc/fantasy-start-right-screen.webp'))
    case 'ofc_fantasy_screen_center':
      return getSource(require('./ofc/fantasy-start-center-screen.webp'))
    case 'ofc_fantasy_badge':
      return getSource(require('./ofc/ofc-fantasy-badge.webp'))
    case 'image_fantasy_badge_hand_history':
      return getSource(require('./ofc/fantasy-badge.webp'))
    case 'image_ofc_button_cross':
      return getSource(require('./others/cross-orange-filled-gradient.webp'))
    case 'image_ofc_button_tick':
      return getSource(require('./others/tick-yellow-filled-gradient.webp'))
    case 'image_ofc_rewards':
      return getSource(require('./others/ofc-rewards.webp'))
    case 'ofc_game_card_regular':
      return getSource(require('./ofc/ofc-game-card-regular.webp'))
    case 'ofc_game_card_progressive':
      return getSource(require('./ofc/ofc-game-card-progressive.webp'))
    case 'ofc_game_card_ultimate':
      return getSource(require('./ofc/ofc-game-card-ultimate.webp'))
    case 'ofc_pineapple_logo':
      return getSource(require('./ofc/ofc-pineapple-logo.webp'))
    case 'image_rupee_coin':
      return getSource(require('./ofc/rupee-coin.webp'))
    case 'image_pineapple_card':
      return getSource(require('./ofc/pineapple-card.webp'))
    case 'image_rupee_box':
      return getSource(require('./ofc/rupee-box.webp'))
    case 'image_emoji_thumbsup':
      return getSource(require('./ofc/emoji-thumbsup.webp'))
    case 'image_double_rupee':
      return getSource(require('./ofc/double-rupee.webp'))
    case 'image_ofc_micro':
      return getSource(require('./ofc/ofc-micro.webp'))
    case 'image_ofc_nano':
      return getSource(require('./ofc/ofc-nano.webp'))
    case 'image_ofc_low':
      return getSource(require('./ofc/ofc-low.webp'))
    case 'image_ofc_mid':
      return getSource(require('./ofc/ofc-mid.webp'))
    case 'image_ofc_high':
      return getSource(require('./ofc/ofc-high.webp'))
    case 'image_ofc_vip':
      return getSource(require('./ofc/ofc-vip.webp'))
    case 'image_ofc_right_arrow':
      return getSource(require('./ofc/right-arrow.webp'))
    case 'image_cards_hand_history_ofp': return getSource(require('./ofc/cards.webp'))
    case 'image_cash_money_rupee':
      return getSource(require('./ofc/cash-money-rupee.webp'))
    case 'progress_value_bg':
      return getSource(require('./ofc/progress-value-bg.webp'))
    case 'ofc_expiry_time_bg':
      return getSource(require('./ofc/ofc-expiry-time-bg.webp'))
    case 'chevron_left':
      return getSource(require('./ofc/chevron-left.webp'))
    case 'currency':
      return getSource(require('./ofc/currency.webp'))
    case 'info':
      return getSource(require('./ofc/info.webp'))
    case 'lock':
      return getSource(require('./ofc/lock.webp'))
    case 'money_med':
      return getSource(require('./ofc/money-med.webp'))
    case 'coin_balance':
      return getSource(require('./ofc/coin-balance.webp'))
    case 'no_data':
      return getSource(require('./ofc/no-data.webp'))
    case 'money_light_icon':
      return getSource(require('./ofc/money-light-icon.webp'))
    case 'money_double':
      return getSource(require('./ofc/money-double.webp'))
    case 'cash_money':
      return getSource(require('./ofc/cash-money.webp'))
    case 'note':
      return getSource(require('./ofc/money.webp'))
    case 'stars':
      return getSource(require('./ofc/stars.webp'))
    case 'sparkling':
      return getSource(require('./ofc/sparkling.webp'))
    case 'stopwatch':
      return getSource(require('./ofc/stopwatch.webp'))
    case 'upgraded':
      return getSource(require('./ofc/upgraded.webp'))
    case 'blinds_icon':
      return getSource(require('./ofc/blinds_icon.webp'))

    // Legacy User Mobile Mandate
    case 'login_infographic_bg':
      return getSource(require('./others/login-infographic-bg.webp'))
    case 'login_infographic_left':
      return getSource(require('./others/login-infographic-left.webp'))
    case 'login_infographic_right':
      return getSource(require('./others/login-infographic-right.webp'))
    case 'mobile_otp_infographic':
      return getSource(require('./others/mobile-otp-infographic.webp'))
    case 'pineapple': return getSource(require("./ofc/pineapple.webp"))
    case 'ofp_reward_block': return getSource(require("./ofc/ofp-rewards-block.webp"))
    case 'arrow_send': return getSource(require("./ofc/send.webp"))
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
