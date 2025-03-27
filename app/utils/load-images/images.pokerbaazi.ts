import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import { remoteImageMap } from '@assets'

export const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

export const APP_STATIC_IMAGE_URL = config.STATIC_IMAGE_CONFIG_BASE_URL

export const remoteImages = {
  // App Splash Screen Image
  image_app_launch_splash: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/splash/splash-mobile.webp`),

  image_desk_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-1.webp`),
  image_desk_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-2.webp`),
  image_desk_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-3.webp`),
  image_desk_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-4.webp`),
  image_desk_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-5.webp`),
  image_desk_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-6.webp`),
  image_background_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-1.webp`),
  image_background_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-2.webp`),
  image_background_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-3.webp`),
  image_background_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-4.webp`),
  image_background_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-5.webp`),
  image_background_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-6.webp`),
  image_background_tourney_zoom: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-zoom-1.webp`),
  image_background_tourney_aof: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-aof-1.webp`),
  image_background_tutorial_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tutorial-1.webp`),
  image_desk_tourney_zoom: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-zoom-1.webp`),
  image_desk_tourney_aof: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-aof-1.webp`),
  image_desk_tutorial_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tutorial-1.webp`),
  image_table_preview_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-1.webp`),
  image_table_preview_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-2.webp`),
  image_table_preview_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-3.webp`),
  image_table_preview_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-4.webp`),
  image_table_preview_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-5.webp`),
  image_table_preview_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-6.webp`),
  image_table_thumb_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-1.webp`),
  image_table_thumb_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-2.webp`),
  image_table_thumb_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-3.webp`),
  image_table_thumb_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-4.webp`),
  image_table_thumb_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-5.webp`),
  image_table_thumb_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-6.webp`),
  my_career_header_bg_image: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/game-profile/career-header-image.webp`),
  // Splash table theme images
  image_desk_mega_splash: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-cash-mega-splash-0.webp`),
  image_background_mega_splash: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-cash-mega-splash-0.webp`),
  image_desk_mega_splash_aof: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-aof-mega-splash-0.webp`),
  image_background_mega_splash_aof: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-aof-mega-splash-0.webp`),

  // Bad Beat Counter Images
  image_bad_beat_video_thumbnail: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/bad-beat-counter/common/bad-beat-video-thumbnail.webp`),
  image_run_meter_video_thumbnail: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/bad-beat-counter/common/run-meter-video-thumbnail.webp`),
  video_bad_beat_counter_anim: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/bad-beat-counter/common/counter-animation.mp4`),
  video_bad_beat_header_anim: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/bad-beat-counter/common/list-header-animation.mp4`),
  // Money Maker Banner
  money_maker_banner: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/money-maker/money-maker-banner.webp`),

  image_leaderboard_coming_soon: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/leaderboard/leaderboard-coming-soon.webp`),

  //RAF 2.0

  image_friends: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/friends.webp`),
  image_active_referrals: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/active-referrals.webp`),
  image_rewards_banner: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/rewards-banner.webp`),
  image_fr_band: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/fr-band.webp`),
  image_daily_reward_refree: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/daily-reward-refree.webp`),
  image_reward_refree: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/reward-refree.webp`),
  image_expired_referrals: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/expired-referrals.webp`),
  image_private_banner: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/create-private-table-raf.webp`),
}

export const images = {
  ...remoteImageMap,
  ...remoteImages,

  // Home Screen

  'image_checkbox_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-remove-chips/assets/checkbox-icon.png')),
  'image_chips': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-buy-in/assets/chips.png')),
  'image_stats': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-stats/assets/stats.png')),
  'image_stats_outer_ring': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-stats/assets/outer-ring.webp')),
  'image_checkbox': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-menu/assets/checkbox.png')),
  'image_user_level': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-menu/assets/user-level.png')),
  'image_color_tick_game_table': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/color-tick-game-table.png')
  ),
  'image_edit_avatar': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/edit-avatar.png')),
  'image_no_color': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/notes-no-color.png')),
  'image_blue_tick_verified': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/blue-tick.webp')),
  'image_thumb_slider_gameplay': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-topup/assets/thumb-slilder-gameplay.png')
  ),

  'image_narrator': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/narrator.webp')),
  'image_narrator_text_chip': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/text-chip.webp')),
  'image_dealer_button_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/dealer-button.webp')
  ),
  'image_review_hand_ranking': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-review-hand-ranking/assets/hand-ranking-background.webp')
  ),
  'image_right_arrow_tooltip': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/right-arrow-tooltip.png')
  ),
  'image_left_arrow_tooltip': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/left-arrow-tooltip.png')
  ),
  'image_up_arrow_tooltip': getSource(require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/up-arrow-tooltip.png')),
  'image_tap_to_celebrate': getSource(require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/tap-to-celebrate.png')),

  'image_aof_allin_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-allin-button.webp')
  ),
  'image_aof_fold_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-fold-button.webp')
  ),

  'image_cup': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/cup.png')
  ),
  'image_first_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/first-prize-icon.webp')
  ),
  'image_next_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/next-prize-icon.webp')
  ),

  'image_audio_note': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/audio-note.png')),
  'image_block_sign': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/block-sign.png')),
  'image_audio_note_small': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/audio-note-small.png')),
  'image_send_button': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/send-button.png')),
  'image_reply_chat': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/reply.png')),
  'image_clipboard': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/copy.png')),
  'image_bin': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/delete.png')),
  'image_send': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/send.png')),
  'image_down_slider': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/down-slider.png')),
  'image_up_slider': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/up-slider.png')),
  'image_left_arrow': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/left-arrow.png')),
  'image_right_arrow': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/right-arrow.png')),

  'image_practice_poker': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tutorial-first-hand-ending-modal/assets/practice-poker.webp')
  ),
  'image_kudos': getSource(require('../../screens/poker-tables/poker-modals/poker-tutorial-second-hand-ending-modal/assets/kudos.webp')),

  'image_flop_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/flop-placeholder.webp')
  ),
  'image_turn_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/turn-placeholder.webp')
  ),
  'image_river_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/river-placeholder.webp')
  ),

  'image_hand_starting': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/hand-starting-icon.webp')
  ),
  'image_no_money': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/no-money-icon.webp')),

  'image_in_the_money': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/in-the-money-icon.webp')
  ),

  'image_stats_total_cashes': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/stats-total-cashes.png')
  ),
  'image_stats_tour_cashed': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/stats-tour-cashed.png')
  ),
  'image_stats_tour_played': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/stats-tour-played.png')
  ),
  'image_stats_tour_won': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/stats-tour-won.png')),
  'image_maintenance_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/maintenance-icon.webp')
  ),
  'image_play_button': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/play-button.webp')),

  'image_up_green_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-deal/assets/up-green-icon.png')),
  'image_down_red_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-deal/assets/down-red-icon.png')),

  // Filters

  'image_popup_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-personalised-target/assets/popup-bg.webp')),
  'image_money_bag': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-personalised-target/assets/money-bag.webp')),
  'image_forward_arrow': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-personalised-target/assets/arrow-forward.webp')
  ),
  'image_learn_poker_hindi': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/learn-poker-hindi.webp')
  ),
  'image_learn_poker_english': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/learn-poker-english.webp')
  ),

  'image_time_bank_rule_1': getSource(require('../../screens/poker-tables/poker-table-view/assets/time-bank-rule-1.webp')),
  'image_time_bank_rule_2': getSource(require('../../screens/poker-tables/poker-table-view/assets/time-bank-rule-2.webp')),
  'image_splash_the_pot_rule_1': getSource(require('../../screens/poker-tables/poker-table-view/assets/splash-the-pot-rule-1.webp')),
  'image_splash_the_pot_rule_2': getSource(require('../../screens/poker-tables/poker-table-view/assets/splash-the-pot-rule-2.webp')),
  'image_extra_time_button': getSource(require('../../screens/poker-tables/poker-table-view/assets/extra-time-button.webp')),
  'image_extra_time_button_clicked': getSource(
    require('../../screens/poker-tables/poker-table-view/assets/extra-time-button-clicked.webp')
  ),
  'image_extra_time': getSource(require('../../screens/poker-tables/poker-table-view/assets/extra-time-icon.png')),
  'show_card_icon': getSource(require('../../screens/poker-tables/poker-table-view/assets/show-card-icon.png')),
  'image_deal_icon': getSource(require('../../screens/poker-tables/poker-table-view/assets/deal-icon.png')),

  'image_frame_avatar': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring.webp')),
  'image_frame_avatar_lb_1': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-1.webp')
  ),
  'image_frame_avatar_lb_2': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-2.webp')
  ),
  'image_frame_avatar_lb_3': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-3.webp')
  ),
  'image_divider': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/divider.png')),
  'image_rit_background': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-rit/assets/block-rit-background.png')
  ),
  'image_winner_top_glow': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-winner/assets/winner-top-glow.png')),

  'image_dealer_button': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-dealer/assets/dealer/dealer-button.png')
  ),
  'image_dealer_shadow': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-dealer-tutorial/assets/dealer/dealer-shadow.webp')
  ),
  'image_bounty_chip': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/bounty-chips/assets/bounty-icon.png')
  ),

  'image_chip_default': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip.webp')),
  'image_chip_blue': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-blue.webp')),
  'image_chip_maroon': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-maroon.webp')),
  'image_chip_green': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-green.webp')),
  'image_chip_purple': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-purple.webp')),
  'image_chip_yellow': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-yellow.webp')),

  'image_stack_chip_default': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip.webp')
  ),
  'image_stack_chip_blue': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip-blue.webp')
  ),
  'image_stack_chip_maroon': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip-maroon.webp')
  ),
  'image_stack_chip_green': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip-green.webp')
  ),
  'image_stack_chip_purple': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip-purple.webp')
  ),
  'image_stack_chip_yellow': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/stack-chip-yellow.webp')
  ),

  'image_sitting_out': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/sitting-out.webp')),
  'image_disconnected': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/disconnected.webp')),
  'image_seat_plus': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-plus.png')),
  'image_seat_empty': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-empty.png')),
  'image_seat_reserved': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-reserved.png')),
  'image_top_up': getSource(require('../../screens/poker-tables/poker-table-view/components/table-top-up-button/assets/top-up-icon.webp')),
  'image_remove_chips': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-remove-chips/assets/remove-chips-icon.png')
  ),
  'image_highlighter': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/highlighter.webp')
  ),
  'image_hand_strength_bg': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/hand-strength-bg.webp')
  ),

  'image_close': getSource(require('../../screens/poker-tables/poker-table-view-tutorial/components/table-close-button/assets/close.png')),
  'image_next_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-next-button/assets/next-arrow.png')
  ),
  'image_prev_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-prev-button/assets/prev-arrow.png')
  ),
  'image_play_gameplay_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-pause-button/assets/pause-button.png')
  ),
  'image_pause_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-pause-button/assets/play-button.png')
  ),
  'image_mute_button': getSource(require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/mute.png')),
  'image_unmute_button': getSource(require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/unmute.png')),
  'image_your_seat': getSource(require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-details/assets/your-seat.png')),
  'image_winner_background': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-winner/assets/background.webp')),
  'image-tutorial-seat-background': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-player/assets/tutorial-seat-background.webp')
  ),
  'image_player_blackout': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/blackout.webp')),
  'image_player_blackout_badge': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/blackout-badge.webp')
  ),
  'image_player_background': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/player.webp')),

  'image_table_info': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-info-button/assets/table-info-icon.webp')
  ),
  'image_super_rule_1': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/sh-rule-1.webp')),
  'image_super_rule_2': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/sh-rule-2.webp')),
  'image_aof_header_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/aof-header-bg.webp')),
  'image_aof_rule_1': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/aof-rule-1.webp')),
  'image_aof_rule_2': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/aof-rule-2.webp')),
  'image_aof_rule_3': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/aof-rule-3.webp')),
  'image_aof_rule_4': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-table-info/assets/aof-rule-4.webp')),

  'image_highlight_overlay': getSource(require('../../screens/poker-tables/poker-table-view/assets/highlighter-overlay.webp')),

  // Winner Popups
  'image_winner_congratulations': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/congratulations_popup.webp')
  ),
  'image_winner_save_to_gallery': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/save_to_gallery.webp')
  ),
  'image_winner_share': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/share.webp')),
  'image_winner_supporter_left': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/supporter_left.webp')
  ),
  'image_winner_supporter_right': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/supporter_right.webp')
  ),
  'image_winner_coins_left': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/coins_left.webp')),
  'image_winner_coins_right': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/coins_right.webp')
  ),
  'image_close_popup': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/close-popup.webp')),
  'image_tournament_winner_congratulations_rank_1': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/tournament-winner/tournament-winner-rank-1.webp')
  ),
  'image_tournament_winner_congratulations_rank_2': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/tournament-winner/tournament-winner-rank-2.webp')
  ),
  'image_tournament_winner_congratulations_rank_3': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/tournament-winner/tournament-winner-rank-3.webp')
  ),
  'image_tournament_bust_out_congratulations': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bust-out-congratulations/popup-bust-out.webp')
  ),
  'image_tournament_bust_out': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bust-out-thanks/popup-bust-out.webp')
  ),
  'image_tournament_bounty_congratulations': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bounty-congratulations/bounty-congratulations.webp')
  ),
  'image_tournament_winner_info': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/winner-info/winner-info.webp')
  ),
  'image_tournament_winner_info_1': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/winner-info/winner-info-1.webp')
  ),
  'image_tournament_winner_info_2': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/winner-info/winner-info-2.webp')
  ),
  'image_tournament_winner_info_3': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/winner-info/winner-info-3.webp')
  ),
  'image_tournament_bounty_amount': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bounty-amount/bounty-amount.webp')
  ),
  'image_tournament_bounty_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bounty-icon/bounty-icon.webp')
  ),
  'image_tournament_ticket': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/tournament-ticket/tournament-ticket.webp')
  ),
  'image_tournament_tickets_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/tickets-icon/tickets-icon.webp')
  ),
  'image_tournament_back_arrow': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/back-arrow.webp')
  ),
  'image_tournament_bust_out_rank': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner-popup/assets/bust-out-rank/bust-out-rank.webp')
  ),

  // BBC hand info header
  'image_timer': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/timer.webp')),
  'image_ev_timer_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/table-ev-pot-bg.webp')),
  'image_no_ev_cta_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/no-ev-cta-bg.webp')),
  'image_ev_cta_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/ev-cta-bg.webp')),
  'image_ev_line_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/ev-line-bg.webp')),
  'image_ev_used_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/ev-used-bg.webp')),

  // Money Maker Images

  'image_transfer_winnings': getSource(require('../../screens/poker-tables/poker-table-view/assets/transfer-winnings.webp')),

  // Missions

  'image_missions_progress_card': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/missions-progress-bg.webp')
  ),
  'image_missions_congrats_card': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/missions-congrats-bg.webp')
  ),
  'image_missions_coin': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/mission-coin.webp')),

  // Leaderboard
  'leaderboard_rank': getSource(require('../../screens/poker-tables/poker-table-view/assets/leaderboard-rank.webp')),
  'leaderboard_prize': getSource(require('../../screens/poker-tables/poker-table-view/assets/leaderboard-prize.webp')),
  'leaderboard_rank_1': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-rank-1.webp')
  ),
  'leaderboard_rank_2': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-rank-2.webp')
  ),
  'leaderboard_rank_3': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-rank-3.webp')
  ),
  'leaderboard_winner_bg_rank_1': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-bg-rank-1.webp')
  ),
  'leaderboard_winner_bg_rank_2': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-bg-rank-2.webp')
  ),
  'leaderboard_winner_bg_rank_3': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-bg-rank-3.webp')
  ),
  'leaderboard_winner_bg_rank_4': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-bg-rank-4.webp')
  ),
  'leaderboard_winner_empty_golden': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-empty-golden.webp')
  ),
  'leaderboard_winner_empty_silver': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-empty-silver.webp')
  ),
  'leaderboard_winner_empty_bronze': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-leaderboard/assets/leaderboard-winner-empty-bronze.webp')
  ),
  'image_table_leaderboard_empty': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-empty.webp')
  ),
  'image_table_leaderboard_star': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-star.webp')
  ),
  'image_table_leaderboard_icon': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-icon.webp')
  ),
  'image_table_leaderboard_icon_golden': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-icon-golden.webp')
  ),
  'image_table_leaderboard_icon_silver': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-icon-silver.webp')
  ),
  'image_table_leaderboard_icon_bronze': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-icon-bronze.webp')
  ),
  'image_table_leaderboard_rank_background': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-rank-background.webp')
  ),
  'image_table_leaderboard_rank_increase_button': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/leaderboard-rank-increased-button.webp')
  ),
  'image_table_leaderboard_rank_increased': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/leaderboard-rank-increased.webp')
  ),
  'image_table_leaderboard_rank_decreased_button': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/leaderboard-rank-decreased-button.webp')
  ),
  'image_table_leaderboard_rank_decreased': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/leaderboard-rank-decreased.webp')
  ),
  'range_slider_thumb': getSource(require('../../assets/images/poker-table/range-slider-thumb.webp')),

  //WPT Winners
  'image_wpt_winner_top': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/wpt/winnertop.webp`),
  'image_wpt_winner_bottom': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/wpt/winnerbottom.webp`),
  'image_wpt_card_bg': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/wpt/cardbg.webp`),
  'image_wpt_final_events_bg': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/wpt/FinalEventsbg.webp`),
  'image_wpt_cash_icon': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/wpt/cash.webp`)
}
