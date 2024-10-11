import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

const APP_STATIC_IMAGE_URL = config.STATIC_IMAGE_CONFIG_BASE_URL

export const remoteImages = {
  // App Splash Screen Image
  image_app_launch_splash: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/splash/splash-image.webp`),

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
  image_background_tourney_0: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-0.webp`),
  image_background_tourney_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-1.webp`),
  image_background_tourney_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-2.webp`),
  image_background_tourney_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-3.webp`),
  image_background_tourney_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-4.webp`),
  image_background_tourney_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-5.webp`),
  image_background_tourney_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-6.webp`),
  image_background_tourney_7: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-7.webp`),
  image_background_tourney_8: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-8.webp`),
  image_background_tourney_9: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-9.webp`),
  image_background_tourney_10: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-10.webp`),
  image_background_tourney_11: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-11.webp`),
  image_background_tourney_12: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-12.webp`),
  image_background_tourney_13: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-13.webp`),
  image_background_tourney_14: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-14.webp`),
  image_background_tourney_15: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-15.webp`),
  image_background_tourney_16: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-16.webp`),
  image_background_tourney_17: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-17.webp`),
  image_background_tourney_18: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-18.webp`),
  image_background_tourney_19: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-19.webp`),
  image_background_tourney_20: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-20.webp`),
  image_background_tourney_21: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-21.webp`),
  image_background_tourney_22: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-22.webp`),
  image_background_tourney_23: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-23.webp`),
  image_background_tourney_24: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-24.webp`),
  image_background_tourney_25: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-25.webp`),
  image_background_tourney_26: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-26.webp`),
  image_background_tourney_27: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-27.webp`),
  image_background_tourney_28: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-28.webp`),
  image_background_tourney_29: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-29.webp`),
  image_background_tourney_30: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-30.webp`),
  image_background_tourney_zoom: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-zoom-1.webp`),
  image_background_tourney_aof: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-aof-1.webp`),
  image_background_tutorial_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tutorial-1.webp`),
  image_desk_tourney_0: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-0.webp`),
  image_desk_tourney_1: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-1.webp`),
  image_desk_tourney_2: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-2.webp`),
  image_desk_tourney_3: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-3.webp`),
  image_desk_tourney_4: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-4.webp`),
  image_desk_tourney_5: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-5.webp`),
  image_desk_tourney_6: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-6.webp`),
  image_desk_tourney_7: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-7.webp`),
  image_desk_tourney_8: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-8.webp`),
  image_desk_tourney_9: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-9.webp`),
  image_desk_tourney_10: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-10.webp`),
  image_desk_tourney_11: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-11.webp`),
  image_desk_tourney_12: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-12.webp`),
  image_desk_tourney_13: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-13.webp`),
  image_desk_tourney_14: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-14.webp`),
  image_desk_tourney_15: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-15.webp`),
  image_desk_tourney_16: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-16.webp`),
  image_desk_tourney_17: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-17.webp`),
  image_desk_tourney_18: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-18.webp`),
  image_desk_tourney_19: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-19.webp`),
  image_desk_tourney_20: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-20.webp`),
  image_desk_tourney_21: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-21.webp`),
  image_desk_tourney_22: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-22.webp`),
  image_desk_tourney_23: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-23.webp`),
  image_desk_tourney_24: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-24.webp`),
  image_desk_tourney_25: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-25.webp`),
  image_desk_tourney_26: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-26.webp`),
  image_desk_tourney_27: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-27.webp`),
  image_desk_tourney_28: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-28.webp`),
  image_desk_tourney_29: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-29.webp`),
  image_desk_tourney_30: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-30.webp`),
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
  my_career_header_bg_image: getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/assets/game-profile/career-header-image.webp`),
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
  image_private_banner: getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/refer-a-friend/create-private-table-raf.webp`)
}

export const images = {
  ...remoteImages,

  // Common Assets
  'image_games_tournament_prize': getSource(require('../../assets/images/others/tournament-prize-icon.webp')),
  'image_games_tournament_entry': getSource(require('../../assets/images/others/tournament-entry-icon.webp')),
  'image_games_tournament_players': getSource(require('../../assets/images/others/tournament-players-icon.webp')),
  'image_games_rupee': getSource(require('../../assets/images/others/rupee.webp')),
  'image_games_recommended': getSource(require('../../assets/images/others/recommended.webp')),
  'image_table_link': getSource(require('../../assets/images/others/table-link-image.webp')),
  'logo_pb_blue_white': getSource(require('../../assets/images/others/pb-logo-blue-white.webp')),
  'logo_pb_blue_black': getSource(require('../../assets/images/others/pb-logo-blue-black.webp')),
  'logo_pb_white_white': getSource(require('../../assets/images/others/pb-logo-white-white.webp')),
  'image_tournament_first_prize': getSource(require('../../assets/images/others/tournament-first-prize-icon.webp')),

  // Home Screen
  'image_nps_music_icon': getSource(require('../../screens/lobby-home/assets/nps-icon.webp')),
  'image_payment_nudge_icon': getSource(require('../../screens/lobby-home/assets/transaction-icon.webp')),
  'image_placeholder_dark': getSource(require('../../screens/lobby-home/assets/placeholder-image-dark.webp')),
  'image_placeholder_light': getSource(require('../../screens/lobby-home/assets/placeholder-image-light.webp')),
  'username_alert': getSource(require('../../screens/lobby-home/assets/alert.webp')),

  'header_wallet': getSource(require('../../screens/lobby-home/assets/header-wallet.webp')),

  'image_app_launch_splash_placeholder': getSource(require('../../screens/app-launch/app-launch-main/assets/splash-image.webp')),
  'image_door': getSource(require('../../screens/app-debug/assets/door.webp')),
  'image_mode_prod': getSource(require('../../screens/app-debug/assets/mode-prod.webp')),
  'image_mode_stage': getSource(require('../../screens/app-debug/assets/mode-stage.webp')),
  'image_mode_test': getSource(require('../../screens/app-debug/assets/mode-test.webp')),
  'image_ready': getSource(require('../../screens/app-debug/assets/ready.webp')),
  'image_storybook': getSource(require('../../screens/app-debug/assets/storybook.webp')),
  'image_playing_cards': getSource(require('../../screens/drawer-leaderboard/assets/playing-cards/playing_cards.webp')),
  'image_suit': getSource(require('../../screens/drawer-leaderboard/assets/suit/suit.webp')),
  'image_leaderboard_stats_background': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/background.webp')
  ),
  'image_leaderboard_stats_coin': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/coin.png')),
  'image_leaderboard_stats_ledger': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/ledger.png')),
  'image_leaderboard_stats_lic': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/lic.png')),
  'image_leaderboard_stats_money': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/money.png')),
  'image_leaderboard_stats_rank': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/rank.png')),
  'image_leaderboard_stats_trophy': getSource(require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/trophy.png')),
  'image_empty_box': getSource(require('../../screens/drawer-leaderboard/assets/empty-box.webp')),
  'micro-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/micro-stake-container/micro-stake-container.webp')),
  'low-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/low-stake-container/low-stake-container.webp')),
  'nano-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/nano-stake-container/nano-stake-container.webp')),
  'mid-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/mid-stake-container/mid-stake-container.webp')),
  'high-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/high-stake-container/high-stake-container.webp')),
  'vip-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/vip-stake-container.webp')),
  'vip_stake_list_back': getSource(require('../../screens/drawer-leaderboard/assets/vip-list-item-back.webp')),
  'image_vip_congrats_backdrop': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/vip-congrats-backdrop.webp')
  ),
  'image_shining_star': getSource(require('../../screens/drawer-leaderboard/assets/star-shine.webp')),
  'image_leaderboard_stats_active_badge': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/active-badge.png')
  ),

  'image_cash_games_buy_in_icon': getSource(require('../../screens/drawer-my-tickets/assets/cash-games-buy-in-icon.png')),
  'image_guest_auto_logout': getSource(require('../../screens/guest-screens/guest-auto-logout/assets/guest-auto-logout.png')),
  'image_alarm_clock': getSource(require('../../screens/home-tourney-details/assets/alarm-clock.webp')),
  'image_blind_structure': getSource(require('../../screens/home-tourney-details/assets/blind-structure.webp')),
  'image_game_cards': getSource(require('../../screens/home-tourney-details/assets/game-cards.png')),
  'image_games_chip': getSource(require('../../screens/home-tourney-details/assets/games-chip.webp')),
  'image_money': getSource(require('../../screens/home-tourney-details/assets/money.png')),
  'image_question': getSource(require('../../screens/home-tourney-details/assets/question.png')),
  'image_star': getSource(require('../../screens/home-tourney-details/assets/star.png')),
  'image_bug': getSource(require('../../screens/lobby-drawer/assets/bug.webp')),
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
  'image_info_lb_rank_1': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/info-lb-rank-1.webp')),
  'image_info_lb_rank_2': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/info-lb-rank-2.webp')),
  'image_info_lb_rank_3': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-user-info/assets/info-lb-rank-3.webp')),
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
  'image_shadow_card': getSource(require('../../components/icon-card/assets/shadow/card-shadow.webp')),
  'image_card_placeholder': getSource(require('../../components/icon-card/assets/shadow/card-placeholder.webp')),
  'image_checkbox_checked': getSource(require('../../components/rn-elements/assets/checked.png')),
  'image_checkbox_unchecked': getSource(require('../../components/rn-elements/assets/unchecked.png')),
  'image_aof_allin_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-allin-button.webp')
  ),
  'image_aof_fold_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-fold-button.webp')
  ),
  'image_button_inner_shadow_green': getSource(
    require('../../components/buttons/button-inner-shadow/assets/button-inner-shadow-green.webp')
  ),
  'image_button_inner_shadow_red': getSource(require('../../components/buttons/button-inner-shadow/assets/button-inner-shadow-red.webp')),
  'image_button_inner_shadow_orange': getSource(
    require('../../components/buttons/button-inner-shadow/assets/button-inner-shadow-orange.webp')
  ),
  'image_aof_allin_tile': getSource(require('../../components/game-list/all-in-or-fold/aof-game-list-item/assets/aof-tile-allin.webp')),
  'image_aof_fold_tile': getSource(require('../../components/game-list/all-in-or-fold/aof-game-list-item/assets/aof-tile-fold.webp')),
  'image_aof_buyin_bg': getSource(require('../../screens/home-cash-games/components/aof-buy-in-modal/assets/aof-buy-in-bg.webp')),

  'image_cash': getSource(require('../../screens/drawer-hand-history/assets/cash/cash.png')),
  'image_cash_new': getSource(require('../../screens/drawer-hand-history/assets/cash-new/cash-new.png')),
  'image_coin': getSource(require('../../screens/drawer-hand-history/assets/coin/coin.png')),
  'image_hands': getSource(require('../../screens/drawer-hand-history/assets/hands/hands.png')),
  'image_total_winnings': getSource(require('../../screens/drawer-leaderboard-user-model/assets/total-winnings/total-winnings.png')),
  'image_buy_in_icon': getSource(require('../../screens/drawer-my-tickets-details/components/list-item/assets/buy-in-icon.png')),
  'image_cash_games_blinds_icon': getSource(
    require('../../components/game-list/cash-games/cash-game-list-item/assets/cash-games-blinds-icon.png')
  ),
  'image_cash_games_players_icon': getSource(
    require('../../components/game-list/cash-games/cash-game-list-item/assets/cash-games-players-icon.png')
  ),
  'image_money_earned': getSource(require('../../screens/lobby-more-refer-a-friend/friends-invited/assets/money-earned/money-earned.png')),
  'image_cup': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/cup.png')
  ),
  'image_first_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/first-prize-icon.webp')
  ),
  'image_next_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/next-prize-icon.webp')
  ),

  'image_leaderboard_daily_winnings_banner': getSource(require('../../components/leaderboard-daily-winnings/assets/banner-icon.png')),
  'image_leaderboard_daily_winnings_no_winning': getSource(require('../../components/leaderboard-daily-winnings/assets/no-winnings.png')),
  'image_leaderboard_daily_winnings_background': getSource(
    require('../../components/leaderboard-daily-winnings/assets/leaderboard-homepage-bg.png')
  ),
  'image_leaderboard_background_blue': getSource(require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-blue.webp')),
  'image_leaderboard_background_green': getSource(require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-green.webp')),
  'image_leaderboard_background_purple': getSource(
    require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-purple.webp')
  ),

  'image_tourney_cup': getSource(require('../../screens/lobby-winners/assets/tourney-icon/tourney-icon.png')),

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
  'image_share': getSource(require('../../screens/home-private-games/assets/share.png')),
  'image_timer_left': getSource(require('../../screens/home-private-games/assets/time-left.png')),
  'image_red_delete': getSource(require('../../screens/home-private-games/assets/red-delete.png')),
  'image_blue_tick': getSource(require('../../screens/home-private-games/assets/blue-tick.png')),
  'blinds_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/blinds-icon.png')),
  'player_logo_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/player-logo-icon.png')),
  'stakes_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/stakes-icon.png')),
  'anonymous_available_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/anonymous-available-icon.webp')),
  'rit_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/rit-icon.png')),
  'straddle_icon': getSource(require('../../screens/home-cash-games-item-modal/assets/straddle-icon.png')),
  'image_open_table_white': getSource(require('../../components/icon-highlight-active-table/assets/open-table-icon-white.png')),
  'image_open_table_yellow': getSource(require('../../components/icon-highlight-active-table/assets/open-table-icon-yellow.png')),

  'image_hermes_logo': getSource(require('../../screens/lobby-drawer/assets/hermes-logo.png')),
  'image_ios_logo': getSource(require('../../screens/lobby-drawer/assets/ios-logo.png')),
  'image_android_logo': getSource(require('../../screens/lobby-drawer/assets/android-logo.png')),
  'image_no_internet': getSource(require('../../components/generic-error-lottie/assets/no-internet.webp')),
  'image_no_results': getSource(require('../../components/generic-error-lottie/assets/no-results.webp')),
  'image_no_chats': getSource(require('../../components/generic-error-lottie/assets/no-chats.webp')),
  'image_no_leaderboard': getSource(require('../../components/generic-error-lottie/assets/no-leaderboards.webp')),
  'image_no_private_tables': getSource(require('../../components/generic-error-lottie/assets/no-private-tables.webp')),
  'image_cash_emoji': getSource(require('../../components/generic-error-lottie/assets/cash-emoji.webp')),
  'progress_drag_icon': getSource(require('../../components/linear-progress/assets/slider-drag-arrow.png')),
  'progress_drag_icon_dark': getSource(require('../../components/linear-progress/assets/slider-drag-arrow-dark.png')),
  'image_practice_poker': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tutorial-first-hand-ending-modal/assets/practice-poker.webp')
  ),
  'image_kudos': getSource(require('../../screens/poker-tables/poker-modals/poker-tutorial-second-hand-ending-modal/assets/kudos.webp')),
  'image_ribbon': getSource(require('../../components/custom-animated-button-with-lottie/assets/ribbon.png')),
  'image_arrow_forward': getSource(require('../../screens/start-tutorial/assets/arrow-forward.webp')),
  'image_start_tutorial_background': getSource(require('../../screens/start-tutorial/assets/start-tutorial-background.webp')),
  'image_learn_poker': getSource(require('../../screens/start-tutorial/assets/learn-poker.webp')),
  'image_flop_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/flop-placeholder.webp')
  ),
  'image_turn_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/turn-placeholder.webp')
  ),
  'image_river_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/river-placeholder.webp')
  ),

  'image_all_active_icon': getSource(require('../../screens/home-tourney/assets/all-active-icon.png')),
  'image_nps_icon': getSource(require('../../screens/home-tourney/assets/nps-icon.png')),
  'image_ppl_icon': getSource(require('../../screens/home-tourney/assets/ppl-icon.png')),
  'image_satellites_icon': getSource(require('../../screens/home-tourney/assets/satellites-icon.png')),

  'image_tournament_icon': getSource(require('../../components/tourney/tourney-list-item/assets/tournament-default-icon.webp')),
  'image_satellite_icon': getSource(require('../../components/tourney/tourney-list-item/assets/tournament-ticket-icon.webp')),
  'image_bounty_icon': getSource(require('../../components/tourney/tourney-list-item/assets/tournament-bounty-icon.webp')),
  'image_multi_day_icon': getSource(require('../../components/tourney/tourney-list-item/assets/tournament-multi-day-icon.webp')),
  'image_timer_icon': getSource(require('../../components/tourney/tourney-list-item/assets/tournament-timer-icon.png')),
  'image_ribbon_lower': getSource(require('../../components/tourney/tourney-list-item/assets/ribbon-lower.png')),
  'image_ribbon_upper': getSource(require('../../components/tourney/tourney-list-item/assets/ribbon-upper.png')),
  'image_small_cup_icon': getSource(require('../../components/tourney/tourney-list-item/assets/small-cup-icon.png')),
  'image_ticket_icon': getSource(require('../../components/tourney/tourney-list-item/assets/ticket-icon.png')),

  'image_hand_starting': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/hand-starting-icon.webp')
  ),
  'image_no_money': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/no-money-icon.webp')),
  'image_no_user': getSource(require('../../screens/home-tourney-details/assets/image-no-user.webp')),
  'image_in_the_money': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/in-the-money-icon.webp')
  ),
  'image_leaderboard_badge_one': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-one.png')),
  'image_leaderboard_badge_two': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-two.png')),
  'image_leaderboard_badge_three': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-three.png')),

  'image_play_icon': getSource(require('../../components/audio-player-component/assets/play.png')),
  'image_pause_icon': getSource(require('../../components/audio-player-component/assets/pause.png')),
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
  'image_time_bomb': getSource(require('../../screens/home-sit-and-go/assets/time-bomb/time-bomb.png')),
  'image_first_position_win': getSource(require('../../screens/home-sit-and-go/assets/1st/1st.png')),
  'image_player': getSource(require('../../screens/home-sit-and-go/assets/player/player.png')),
  'image_sng_regular_speed': getSource(require('../../screens/home-sit-and-go/assets/regular-speed/h-turbo.png')),
  'image_sng_turbo_speed': getSource(require('../../screens/home-sit-and-go/assets/turbo/h-turbo.png')),
  'image_sng_hyper_turbo_speed': getSource(require('../../screens/home-sit-and-go/assets/hyper-turbo/hh-turbo.png')),
  'image_sng_all_icon': getSource(require('../../screens/home-sit-and-go/assets/all-icon.webp')),
  'image_sng_heads_up_icon': getSource(require('../../screens/home-sit-and-go/assets/heads-up-icon.webp')),
  'image_sng_multi_way_icon': getSource(require('../../screens/home-sit-and-go/assets/multi-way-icon.webp')),
  'image_prize_ticket_icon': getSource(require('../../screens/home-sit-and-go/assets/prize-ticket/prize-ticket.png')),

  // Filters
  'image_filter_holdem': getSource(require('../../components/filter-buttons-new/assets/filter-icon-holdem.webp')),
  'image_filter_plo': getSource(require('../../components/filter-buttons-new/assets/filter-icon-plo.webp')),
  'image_filter_super_holdem': getSource(require('../../components/filter-buttons-new/assets/filter-icon-super-holdem.webp')),
  'image_filter_low': getSource(require('../../components/filter-buttons-new/assets/filter-icon-low.webp')),
  'image_filter_mid': getSource(require('../../components/filter-buttons-new/assets/filter-icon-mid.webp')),
  'image_filter_high': getSource(require('../../components/filter-buttons-new/assets/filter-icon-high.webp')),
  'image_filter_vip': getSource(require('../../components/filter-buttons-new/assets/filter-icon-vip.webp')),
  'image_filter_fast': getSource(require('../../components/filter-buttons-new/assets/filter-icon-fast.webp')),
  'image_filter_aof': getSource(require('../../components/filter-buttons-new/assets/filter-icon-aof.webp')),
  'image_filter_featured': getSource(require('../../components/filter-buttons-new/assets/filter-icon-featured.webp')),
  'image_filter_finished': getSource(require('../../components/filter-buttons-new/assets/filter-icon-finished.webp')),
  'image_filter_started': getSource(require('../../components/filter-buttons-new/assets/filter-icon-started.webp')),
  'image_filter_satellite': getSource(require('../../components/filter-buttons-new/assets/filter-icon-satellite.webp')),
  'image_filter_upcoming': getSource(require('../../components/filter-buttons-new/assets/filter-icon-upcoming.webp')),
  'image_filter_buy_in': getSource(require('../../components/filter-buttons-new/assets/filter-icon-buy-in.webp')),
  'image_filter_my_tourney': getSource(require('../../components/filter-buttons-new/assets/filter-icon-my-tourney.webp')),

  'image_refer_invite_banner': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/refer-invite-banner.png')),
  'image_code_copy': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/Copy.png')),
  'image_whatsapp_white': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/Whatsapp.png')),
  'images_arrow_right': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/arrow-right.webp')),
  'image_bonus_left': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/bonus-left.webp')),
  'image_byot': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/byot.webp')),
  'image_check_earnings': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/check-earnings.webp')),
  'image_earn_more': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/earn-more.webp')),
  'image_refer_invite_illustration': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/invite-friends-illustration.webp')
  ),
  'image_refer_invite_left': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/invite-left.webp')),
  'image_more_merrier': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/more-merrier.webp')),
  'image_next_milestone': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/next-milestone.webp')),
  'image_refer_nudge_illustration': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/nudge-illustration.webp')
  ),
  'image_refer_hiw_performance': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/performance-bonus.webp')),
  'image_share_icon': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/raf-share.webp')),
  'images_refer_kyc': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/refer-kyc.webp')),
  'image_refer_target': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/refer-target.webp')),
  'image_withdrawable_earnings': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/withdrawable-earnings.webp')
  ),
  'image_refer_nudge_icon': getSource(require('../../screens/lobby-more-refer-a-friend/friends-invited/assets/nudge-icon.png')),
  'image_footer_referral_icon': getSource(require('../../components/navigation/icon-footer-tab/assets/footer-refer-icon.webp')),
  'image_referral_empty_screen': getSource(require('../../components/referral-reward-popup-modal/assets/refer-and-earn-empty-screen.webp')),
  'image_referral_popup_modal': getSource(require('../../components/referral-reward-popup-modal/assets/refer-and-earn-popup-modal.webp')),
  'image_star_icon': getSource(require('../../components/referral-reward-popup-modal/assets/star.webp')),

  'image_placeholder': getSource(require('../../components/custom-native-components/assets/placeholder-image.jpg')),
  'image_placeholder_transparent': getSource(require('../../components/custom-native-components/assets/placeholder-image-transparent.png')),

  'image_satellite_step_satty': getSource(require('../../screens/home-tourney-satellite-explanation/assets/step-satty.webp')),
  'image_satellite_tickets': getSource(require('../../screens/home-tourney-satellite-explanation/assets/tickets.webp')),
  'image_satellite_multi_flight': getSource(require('../../screens/home-tourney-satellite-explanation/assets/multi-flight.webp')),
  'image_no_internet_icon': getSource(require('../../components/oge-authorization/assets/no-internet.webp')),
  'image_bulb': getSource(require('../../components/screen-blocker/assets/bulb.webp')),
  'baazi_fair_play': getSource(require('../../components/screen-blocker/assets/baazi-fair-play.webp')),
  'image_zoom_list': getSource(require('../../screens/home-cash-games/assets/zoom-card-icon.png')),
  'image_switch_logo_yellow': getSource(require('../../screens/home-cash-games/assets/switch-logo-yellow.webp')),
  'tick_circle': getSource(require('../../components/screen-blocker/assets/tick-circle.webp')),
  'image_aof_tag': getSource(require('../../screens/drawer-hand-history/assets/allin-fold/allin-fold-tag.webp')),

  'more_app_appearance_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-appearnace-icon.webp')),
  'more_game_settings_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-game-settings-icon.webp')),
  'more_app_updates_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-updates-icon.webp')),
  'more_app_music_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-music-icon.webp')),
  'more_security_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-security-icon.webp')),
  'more_invite_friends_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-invite-friends-icon.webp')),
  'more_careers_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-careers-icon.webp')),
  'more_helpdesk_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-helpdesk-icon.webp')),
  'more_legality_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-legality-icon.webp')),
  'more_logout_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-logout-icon.webp')),
  'more_poker_school_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-poker-school-icon.webp')),
  'more_privacy_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-privacy-icon.webp')),
  'more_responsible_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-responsible-icon.webp')),
  'more_rng_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-rng-icon.webp')),
  'more_terms_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-terms-icon.webp')),
  'more_about_us_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-about-us-icon.webp')),
  'heart_attack_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/heart-attack.webp')),
  'more_how_to_play_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-how-to-play-icon.webp')),
  'more_fairplay_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-fairplay-icon.webp')),

  'image_confetti': getSource(require('../../components/how-to-card/assets/confetti.png')),
  'image_ftd_unlocked': getSource(require('../../components/how-to-card/assets/open-lock.png')),
  'image_ftd_poker_table': getSource(require('../../components/how-to-card/assets/poker-table.png')),
  'image_ftd_coins_cash': getSource(require('../../components/how-to-card/assets/coins-cash.png')),
  'image_ftd_casino': getSource(require('../../components/how-to-card/assets/casino-app.png')),

  'ftd_home_bg': getSource(require('../../components/ftd-bonus-tile-view/assets/ftd-bg.png')),
  'image_ftd_release': getSource(require('../../components/how-to-card/assets/image-ftd-release.png')),
  'my_career_score': getSource(require('../../screens/lobby-game-profile/assets/score.png')),
  'my_career_clock': getSource(require('../../screens/lobby-game-profile/assets/clock.png')),
  'image_turbo_tag_light': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-light.webp')),
  'image_turbo_tag_dark': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-dark.webp')),
  'image_turbo_tag_bg': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-bg.webp')),
  'image_heads_up_tag_light': getSource(require('../../screens/home-cash-games-item-modal/assets/heads-up-tag-light.webp')),
  'image_heads_up_tag_dark': getSource(require('../../screens/home-cash-games-item-modal/assets/heads-up-tag-dark.webp')),

  'update_username_background': getSource(require('../../components/update-username-banner/assets/update-username-background.webp')),
  'update_username_avatar_background': getSource(
    require('../../components/update-username-banner/assets/update-username-avatar-background.webp')
  ),
  'edit_icon': getSource(require('../../screens/lobby-drawer/assets/edit_icon.png')),
  'bonus_image': getSource(require('../../screens/post-signup-bonus/assets/bonus_image.png')),
  'how_to_play_tile_background': getSource(require('../../components/how-to-play-tile-view/assets/learn-video.webp')),
  'welcome_page': getSource(require('../../screens/welcome-user/assets/welcome-page.webp')),
  'image_pokerbaazi': getSource(require('../../screens/welcome-user/assets/pokerbaazi.webp')),
  'beg_player_button': getSource(require('../../screens/welcome-user/assets/beg-player-button.webp')),
  'pro_player_button': getSource(require('../../screens/welcome-user/assets/pro-player-button.webp')),
  'beg_player_avatar': getSource(require('../../screens/welcome-user/assets/beg-player-avatar.webp')),
  'pro_player_avatar': getSource(require('../../screens/welcome-user/assets/pro-player-avatar.webp')),
  'arrow_select': getSource(require('../../screens/welcome-user/assets/arrow-select.webp')),
  'beg_user_bg': getSource(require('../../screens/loading-experience/assets/beg-user-bg.webp')),
  'pro_user_bg': getSource(require('../../screens/loading-experience/assets/pro-user-bg.webp')),
  'achievements_badge_bg': getSource(require('../../screens/loading-experience/assets/achievements-badge-bg.webp')),
  'image_poker_excellence': getSource(require('../../screens/loading-experience/assets/poker-excellence.webp')),
  'image_poker_usercount': getSource(require('../../screens/loading-experience/assets/poker-usercount.webp')),
  'image_poker_prizemoney': getSource(require('../../screens/loading-experience/assets/poker-prizemoney.webp')),

  'close_icon': getSource(require('../../components/video-home/assets/close-icon.webp')),
  'full_screen_icon': getSource(require('../../components/video-home/assets/full-screen-icon.webp')),

  'poker_school_intro_bg': getSource(require('../../screens/poker-school-intro/assets/poker-school-intro-bg.webp')),
  'poker_school_icon': getSource(require('../../screens/poker-school-intro/assets/poker-school-icon.webp')),
  'image_personalised_target': getSource(
    require('../../components/personalised-targets-profile-drawer-tile/assets/personalised-target.webp')
  ),
  'image_target_icon': getSource(require('../../components/personalised-targets-profile-drawer-tile/assets/target-icon.webp')),
  'image_right_arrow_icon': getSource(require('../../components/personalised-targets-profile-drawer-tile/assets/right-target-arrow.webp')),
  'target_background': getSource(require('../../components/personalised-targets-bottom-modal/assets/target-background.webp')),
  'target_details_bg': getSource(require('../../screens/personalised-targets-target-details/assets/target-details-bg.webp')),
  'close_circle_icon': getSource(require('../../screens/personalised-targets-target-details/assets/close-circle.webp')),
  'target_coins': getSource(require('../../screens/personalised-targets-target-details/assets/target-coins.webp')),
  'progress_coin': getSource(require('../../screens/personalised-targets-target-details/assets/progress-coin.webp')),
  'progress_head': getSource(require('../../screens/personalised-targets-target-details/assets/progress-head.webp')),
  'claim_milestone_bg': getSource(require('../../screens/personalised-targets-target-details/assets/claim-milestone-bg.webp')),
  'milestone_claimed': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-claimed.webp')),
  'thin_check': getSource(require('../../screens/personalised-targets-target-details/assets/thin-check.webp')),
  'milestone_money': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-money.webp')),
  'milestone_coin_shadow': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-coin-shadow.webp')),
  'money_coin': getSource(require('../../screens/personalised-targets-target-details/assets/money-coin.webp')),
  'expired_bg': getSource(require('../../screens/personalised-targets-expired-targets/assets/expired-bg.webp')),
  'expired_bg_overlay': getSource(require('../../screens/personalised-targets-expired-targets/assets/expired-bg-overlay.webp')),
  'expired_tag': getSource(require('../../screens/personalised-targets-expired-targets/assets/expired-tag.webp')),
  'expired_details_bg': getSource(require('../../screens/personalised-targets-expired-targets/assets/expired-details-bg.webp')),
  'expired_target_milestone_bg': getSource(
    require('../../screens/personalised-targets-expired-targets/assets/expired-target-milestone-bg.webp')
  ),
  'target_summary_bg': getSource(require('../../screens/personalised-target-summary/assets/target-summary-bg.webp')),
  'target_icon': getSource(require('../../screens/personalised-target-summary/assets/target-icon.webp')),
  'no_claim_icon': getSource(require('../../screens/personalised-target-summary/assets/no-claim-icon.webp')),
  'active_target_bg': getSource(require('../../screens/personalised-target-summary/assets/active-target-bg.webp')),
  'active_target_overlay': getSource(require('../../screens/personalised-target-summary/assets/active-target-overlay.webp')),
  'active_target_tag': getSource(require('../../screens/personalised-target-summary/assets/active-target-tag.webp')),
  'recent_claim_target_icon': getSource(require('../../screens/personalised-target-summary/assets/recent-claim-icon.webp')),
  'target_trophy': getSource(require('../../screens/personalised-target-summary/assets/target-trophy.webp')),
  'no_active_target': getSource(require('../../screens/personalised-target-summary/assets/no-active-target.webp')),
  'image_coins_stack': getSource(require('../../components/personalised-targets-home-screen-tile/assets/coins-stack.webp')),
  'image_target': getSource(require('../../components/personalised-targets-home-screen-tile/assets/target.webp')),
  'image_ticket_stub_bg': getSource(require('../../screens/personalised-targets-all-tickets/assets/ticket-stub-bg.webp')),
  'image_dotted_divider': getSource(require('../../screens/personalised-targets-all-tickets/assets/dotted-divider-line.webp')),
  'no_claimed_details': getSource(require('../../screens/personalised-targets-coins-ledger/assets/no-claimed-details.webp')),
  'target_claim_bg': getSource(require('../../screens/personalised-targets-target-details/assets/claim-bg.webp')),
  'app_theme_auto': getSource(require('../../screens/app-settings/app-settings-theme/assets/app-theme-auto.webp')),
  'app_theme_light': getSource(require('../../screens/app-settings/app-settings-theme/assets/app-theme-light.webp')),
  'app_theme_dark': getSource(require('../../screens/app-settings/app-settings-theme/assets/app-theme-dark.webp')),
  'milestone_1': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-1.webp')),
  'milestone_2': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-2.webp')),
  'milestone_3': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-3.webp')),
  'milestone_4': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-4.webp')),
  'milestone_5': getSource(require('../../screens/personalised-targets-target-details/assets/milestone-5.webp')),
  'td_arc_bg': getSource(require('../../screens/personalised-targets-target-details/assets/td-arc-bg.webp')),
  'target_details_header_bg': getSource(require('../../screens/personalised-targets-target-details/assets/target-details-header-bg.webp')),
  'expired_target_header_bg': getSource(require('../../screens/personalised-targets-expired-targets/assets/expired-target-header-bg.webp')),
  'image_claimed_milestone_icon': getSource(require('../../screens/personalised-targets-target-details/assets/completed-icon.webp')),

  'image_prize_hint': getSource(require('../../screens/personalised-targets-target-details/assets/claim-hint.webp')),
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

  'image_payment_failed': getSource(require('../../components/payment-nudge/assets/payment-failed.webp')),
  'image_payment_success': getSource(require('../../components/payment-nudge/assets/payment-success.webp')),
  'image_payment_in_progress': getSource(require('../../components/payment-nudge/assets/payment-inprogress.webp')),
  'image_buyIn_icon': getSource(require('../../screens/drawer-leaderboard/assets/buyIn-icon.webp')),
  'image_leaderboard_flag': getSource(require('../../screens/drawer-leaderboard/assets/leaderboard-flag.webp')),
  'image_coin_stack_icon': getSource(require('../../screens/drawer-leaderboard/assets/coins.webp')),
  'image_rank_icon': getSource(require('../../screens/drawer-leaderboard/assets/rank.webp')),
  'image_is_live_in': getSource(require('../../screens/drawer-leaderboard/assets/live-in.webp')),
  'image_leaderboard_not_started': getSource(require('../../screens/drawer-leaderboard/assets/leaderboard-not-started.webp')),
  'image_nps_bg': getSource(require('../../screens/drawer-leaderboard/assets/nps-leaderboard-bg.webp')),
  'image_nps_gold_icon': getSource(require('../../screens/drawer-leaderboard/assets/gold-medal.webp')),
  'image_nps_silver_icon': getSource(require('../../screens/drawer-leaderboard/assets/silver-medal.webp')),
  'image_nps_bronze_icon': getSource(require('../../screens/drawer-leaderboard/assets/bronze-medal.webp')),
  'image_lic_1': getSource(require('../../screens/drawer-leaderboard/assets/lic-1.webp')),
  'image_lic_2': getSource(require('../../screens/drawer-leaderboard/assets/lic-2.webp')),
  'image_lic_3': getSource(require('../../screens/drawer-leaderboard/assets/lic-3.webp')),
  'image_question_circle': getSource(require('../../screens/drawer-leaderboard/assets/question-circle.webp')),
  'image_recent_winning_bg': getSource(require('../../screens/drawer-leaderboard/assets/recent-winning-bg.webp')),
  'image_no_winning': getSource(require('../../screens/drawer-leaderboard/assets/no-winning.webp')),
  'image_winnings': getSource(require('../../screens/drawer-leaderboard/assets/winnings.webp')),
  'image_leaderboard_money': getSource(require('../../screens/drawer-leaderboard/assets/money.webp')),
  'image_leaderboard_rank': getSource(require('../../screens/drawer-leaderboard/assets/rank.webp')),
  'image_insurance': getSource(require('../../screens/drawer-leaderboard/assets/insurance.webp')),
  'image_calendar': getSource(require('../../screens/drawer-leaderboard/assets/calender.webp')),
  'image_is_active': getSource(require('../../screens/drawer-leaderboard/assets/active-dot.webp')),
  'image_profit_micro': getSource(require('../../screens/drawer-leaderboard/assets/profits-micro/profits_micro.webp')),
  'image_profit_low': getSource(require('../../screens/drawer-leaderboard/assets/profits-low/profits_low.webp')),
  'image_profit_mid': getSource(require('../../screens/drawer-leaderboard/assets/profits-mid/profits_mid.webp')),
  'image_profit_high': getSource(require('../../screens/drawer-leaderboard/assets/profits-high/profits_high.webp')),
  'leaderboard_button': getSource(require('../../screens/drawer-leaderboard/assets/leaderboard-button/leaderboard-button.webp')),
  'image_leaderboard_medal_1': getSource(require('../../screens/drawer-leaderboard/assets/gold-medal.webp')),
  'image_leaderboard_medal_2': getSource(require('../../screens/drawer-leaderboard/assets/silver-medal.webp')),
  'image_leaderboard_medal_3': getSource(require('../../screens/drawer-leaderboard/assets/bronze-medal.webp')),
  'image_micro_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/micro-stake-background/micro-stake-background.webp')
  ),
  'image_low_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/low-stake-background/low-stake-background.webp')
  ),
  'image_nano_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/nano-stake-background/nano-stake-background.webp')
  ),
  'image_mid_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/mid-stake-background/mid-stake-background.webp')
  ),
  'image_high_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/high-stake-background/high-stake-background.webp')
  ),
  'image_vip_stake_background': getSource(require('../../screens/drawer-leaderboard/assets/vip-stake-background.webp')),
  'image_user_rank_winning_micro': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-micro/user-rank-winning-micro.webp')
  ),
  'image_user_rank_winning_low': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-low/user-rank-winning-low.webp')
  ),
  'image_user_rank_winning_mid': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-mid/user-rank-winning-mid.webp')
  ),
  'image_user_rank_winning_nano': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-nano/user-rank-winning-nano.webp')
  ),
  'image_user_rank_winning_high': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-high/user-rank-winning-high.webp')
  ),
  'image_user_rank_vip_backdrop': getSource(require('../../screens/drawer-leaderboard/assets/rank-item-vip-backdrop.webp')),
  'image_user_rank_winner_vip_backdrop': getSource(require('../../screens/drawer-leaderboard/assets/user-rank-vip-winner-backdrop.webp')),
  'image_blue_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/blue-oval-shape.webp')
  ),
  'nano-header-image': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/nano-header-image.webp')
  ),
  'image_purple_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/purple-oval-shape.webp')
  ),
  'image_dark_yellow_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/dark-yellow-oval-shape.webp')
  ),
  'image_red_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/red-oval-shape.webp')
  ),
  'image_vip_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/vip-oval-shape.webp')
  ),
  'image_congratulations': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/congratulations.webp')
  ),
  'image_sun_rays': getSource(require('../../screens/drawer-leaderboard/assets/sun-rays.webp')),
  'image_big_arrow': getSource(require('../../screens/drawer-leaderboard/assets/big-arrow.webp')),
  'image_vip_arrow': getSource(require('../../screens/drawer-leaderboard/assets/vip-arrow-right.webp')),
  'image_double_quote': getSource(require('../../screens/drawer-leaderboard/assets/double-quote.webp')),
  'image_money_bag_2': getSource(require('../../screens/drawer-leaderboard/assets/money-bag.webp')),
  'image_left_quote': getSource(require('../../screens/drawer-leaderboard/my-leaderboard/assets/left-double-quote.webp')),
  'image_gold_person': getSource(require('../../screens/drawer-leaderboard/assets/gold-person.webp')),
  'image_sun': getSource(require('../../screens/drawer-leaderboard/assets/sun-icon/sun-icon.webp')),
  'image_chip_micro': getSource(require('../../screens/drawer-leaderboard/assets/chip-micro.webp')),
  'image_chip_low': getSource(require('../../screens/drawer-leaderboard/assets/chip-low.webp')),
  'image_chip_mid': getSource(require('../../screens/drawer-leaderboard/assets/chip-mid.webp')),
  'image_chip_high': getSource(require('../../screens/drawer-leaderboard/assets/chip-high.webp')),
  'image_chip_vip': getSource(require('../../screens/drawer-leaderboard/assets/chip-vip.webp')),
  'image_small_cup_3d_icon': getSource(require('../../screens/drawer-leaderboard/assets/trophy-3d.webp')),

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
  'image_deal_icon_lobby': getSource(require('../../screens/home-tourney-details/components/deal-making/assets/deal-icon-tourney.webp')),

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
  'image_hand_strength_meter': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/hand-strength-meter.webp')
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

  'image_nps_bottom_icon': getSource(require('../../components/navigation/tab-bar-icon-nps/assets/nps-bottom-icon.png')),
  'image_glowing_tab': getSource(require('../../components/custom-animated-tab/assets/glowing-tab.webp')),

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
  'image_super_holdem_logo': getSource(require('../../components/game-list/cash-games/cash-game-list-item/assets/super-holdem-logo.webp')),
  'image_highlight_overlay': getSource(require('../../screens/poker-tables/poker-table-view/assets/highlighter-overlay.webp')),
  'image_cash_item_leaderboard': getSource(
    require('../../components/game-list/cash-games/cash-game-list-item/assets/leaderboard-icon.webp')
  ),

  'image_bbc_icon': getSource(require('../../screens/lobby-drawer/assets/bbc-icon.webp')),
  'image_fingerprint_thumb': getSource(require('../../components/slide-to-unlock/assets/fingerprint-button.webp')),
  'image_biometrics_background': getSource(require('../../screens/authorization/authorization-biometrics/assets/biometrics-bg.webp')),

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

  // Bad Beat Counter Icons
  'image_bad_beat_hand_info_header_left': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/header_left.webp')
  ),
  'image_bad_beat_hand_info_header_right': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/header_right.webp')
  ),
  'image_bad_beat_hand_info_header_vs': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/vs.webp')
  ),
  'image_bad_beat_allin-flop': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-flop.webp')
  ),
  'image_bad_beat_allin_pre_flop': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-pre-flop.webp')
  ),
  'image_bad_beat_allin_turn': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-turn.webp')
  ),
  'image_bad_beat_hand_info_footer_bg': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/footer-bg.webp')
  ),
  'image_bad_beat_bg_win_loss': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/ic_won_or_lost_bg.webp')
  ),

  // BBC game type icons
  'image_bad_beat_aof': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/aof.webp')),
  'image_bad_beat_cash_blue': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/cash-blue.webp')),
  'image_bad_beat_cash': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/cash.webp')),
  'image_bad_beat_freeroll': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/freeroll.webp')),
  'image_bad_beat_switch': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/switch.webp')),
  'image_bad_beat_practice': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/practice.webp')),
  'image_bad_beat_sng': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/sng.webp')),
  'image_bad_beat_tournament': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/tournament.webp')
  ),

  // BBC rank images
  'image_bad_beat_high_card': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/high-card.webp')),
  'image_bad_beat_pair': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/pair.webp')),
  'image_bad_beat_two_pair': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/two-pair.webp')),
  'image_bad_beat_3_kind': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/3-ofa-kind.webp')),
  'image_bad_beat_straight': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/straight.webp')),
  'image_bad_beat_flush': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/flush.webp')),
  'image_bad_beat_full_house': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/full-house.webp')
  ),
  'image_bad_beat_4_kind': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/4-ofa-kind.webp')),
  'image_bad_beat_straight_flush': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/straight-flush.webp')
  ),
  'image_bad_beat_royal_flush': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/royal-flush.webp')
  ),

  // BBC hand info header
  'image_bad_beat_given_unsel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/given-unselected.webp')
  ),
  'image_bad_beat_received_unsel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/received-unselected.webp')
  ),
  'image_bad_beat_given_sel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/given-selected.webp')
  ),
  'image_bad_beat_received_sel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/received-selected.webp')
  ),

  'image_video_play_button': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-common-modal/assets/video-play-button.webp')
  ),
  'image_background_pattern': getSource(require('../../screens/bad-beat-counter/components/showdown-hands/assets/bg-pattern.webp')),
  'image_total_hands_circle': getSource(require('../../screens/bad-beat-counter/components/showdown-hands/assets/total-hands.webp')),
  'image_run_meter_icon': getSource(require('../../screens/bad-beat-counter/components/run-meter/assets/run-meter-icon.webp')),
  'image_run_meter_text_bg': getSource(require('../../screens/bad-beat-counter/components/run-meter/assets/run-meter-text-bg.webp')),
  'image_my_bad_beats_bg': getSource(require('../../screens/bad-beat-counter/components/my-bad-beats/assets/my-bad-beats-bg.webp')),

  'image_given_number_0': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_0.webp')
  ),
  'image_given_number_1': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_1.webp')
  ),
  'image_given_number_2': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_2.webp')
  ),
  'image_given_number_3': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_3.webp')
  ),
  'image_given_number_4': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_4.webp')
  ),
  'image_given_number_5': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_5.webp')
  ),
  'image_given_number_6': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_6.webp')
  ),
  'image_given_number_7': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_7.webp')
  ),
  'image_given_number_8': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_8.webp')
  ),
  'image_given_number_9': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_9.webp')
  ),

  'image_recieved_number_0': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_0.webp')
  ),
  'image_recieved_number_1': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_1.webp')
  ),
  'image_recieved_number_2': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_2.webp')
  ),
  'image_recieved_number_3': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_3.webp')
  ),
  'image_recieved_number_4': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_4.webp')
  ),
  'image_recieved_number_5': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_5.webp')
  ),
  'image_recieved_number_6': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_6.webp')
  ),
  'image_recieved_number_7': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_7.webp')
  ),
  'image_recieved_number_8': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_8.webp')
  ),
  'image_recieved_number_9': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_9.webp')
  ),
  'image_bad_beat_blur_bg': getSource(require('../../screens/bad-beat-counter/components/my-bad-beats/assets/my-bad-beats-blur-bg.webp')),
  'image_no_bad_beat_given': getSource(require('../../screens/bad-beat-counter/assets/no-bad-beat-given.webp')),
  'image_no_bad_beat_received': getSource(require('../../screens/bad-beat-counter/assets/no-bad-beat-received.webp')),
  'image_timer': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/timer.webp')),
  'image_ev_timer_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/table-ev-pot-bg.webp')),
  'image_no_ev_cta_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/no-ev-cta-bg.webp')),
  'image_ev_cta_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-ev-chop-action/assets/ev-cta-bg.webp')),
  'image_ev_line_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/ev-line-bg.webp')),
  'image_ev_used_bg': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-hand-history/assets/ev-used-bg.webp')),
  'image_drawer_ev_line_bg': getSource(require('../../screens/drawer-hand-history-item-modal/assets/ev-chop-line-bg.webp')),
  'image_drawer_ev_line_bg_dark': getSource(require('../../screens/drawer-hand-history-item-modal/assets/ev-chop-line-bg-dark.webp')),
  // poker-tv
  'view_all_icon': getSource(require('../../components/video-component/assets/view-all-icon.webp')),
  'play_icon': getSource(require('../../components/video-component/assets/play-icon.webp')),
  'series_icon': getSource(require('../../components/video-component/assets/series-icon.webp')),
  'share_icon': getSource(require('../../components/video-component/assets/share-icon.png')),
  'thumbnail_sample': getSource(require('../../components/video-component//assets/thumbnail.png')),
  'image_learn_tab_icon': getSource(require('../../navigation/poker-tv-navigator/assets/learn-tab-icon.webp')),
  'image_learn_tab_icon_focused': getSource(require('../../navigation/poker-tv-navigator/assets/learn-tab-icon-focused.webp')),
  'image_poker_tv_tab_icon': getSource(require('../../navigation/poker-tv-navigator/assets/poker-tv-tab-icon.webp')),
  'image_poker_tv_tab_icon_focused': getSource(require('../../navigation/poker-tv-navigator/assets/poker-tv-tab-icon-focused.webp')),
  'image_translate_english': getSource(require('../../screens/poker-tv-video-details/assets/translate-english.webp')),
  'image_translate_hindi': getSource(require('../../screens/poker-tv-video-details/assets/translate-hindi.webp')),
  'image_poker_shorts_play': getSource(require('../../screens/poker-tv-shorts/assets/play.webp')),
  'image_poker_tv_no_content': getSource(require('../../screens/poker-tv-home/components/poker-tv-empty-list-component/assets/poker-tv-no-content.webp')),

  // facebook picture
  'facebook_logo': getSource(require('../../screens/drawer-my-info-modal/assets/facebook.webp')),
  'facebook_background': getSource(require('../../screens/drawer-my-info-modal/assets/facebook-background.webp')),
  'sync_light': getSource(require('../../screens/drawer-my-info-modal/assets/sync-light.webp')),
  'sync_dark': getSource(require('../../screens/drawer-my-info-modal/assets/sync-dark.webp')),
  'delete_light': getSource(require('../../screens/drawer-my-info-modal/assets/delete-light.webp')),
  'delete_dark': getSource(require('../../screens/drawer-my-info-modal/assets/delete-dark.webp')),

  'image_leaderboard_plo_tile': getSource(require('../../screens/drawer-leaderboard-v2/assets/plo-tile.webp')),
  'image_leaderboard_my_leaderboard_tile': getSource(require('../../screens/drawer-leaderboard-v2/assets/my-leaderboard-tile.webp')),
  'image_leaderboard_texas_tile': getSource(require('../../screens/drawer-leaderboard-v2/assets/texas-tile.webp')),
  'image_trophy': getSource(require('../../screens/drawer-leaderboard-v2/assets/trophy.webp')),
  'image_leaderboard_badge': getSource(require('../../screens/drawer-leaderboard-v2/assets/badge.webp')),
  'image_leaderboard_coins': getSource(require('../../screens/drawer-leaderboard-v2/assets/coins.webp')),

  // Leaderboard winnings
  'image_trophy_lb': getSource(require('../../components/leaderboard-winnings/assets/trophy.webp')),
  'image_coins_lb': getSource(require('../../components/leaderboard-winnings/assets/coins.webp')),

  // Private table images
  'image_private_home_header': getSource(require('../../screens/home-private-games-v2/assets/private-home-header-image.webp')),
  'image_private_join_header': getSource(require('../../screens/home-private-games-v2/assets/private-join-header-image.webp')),
  'image_private_share_header': getSource(require('../../screens/home-private-games-v2/assets/private-share-header-image.webp')),
  'join_table_cta': getSource(require('../../screens/home-private-games-v2/assets/join-table-cta.webp')),
  'create_table_cta': getSource(require('../../screens/home-private-games-v2/assets/create-table-cta.webp')),
  'join_cta': getSource(require('../../screens/home-private-games-v2/assets/join-cta.webp')),
  'private_plus_icon': getSource(require('../../screens/home-private-games-v2/assets/create-plus-icon.webp')),
  'private_searchbar': getSource(require('../../screens/home-private-games-v2/assets/search-bar.webp')),
  'private_delete_icon': getSource(require('../../screens/home-private-games-v2/assets/delete-icon.webp')),

  // Money Maker Images
  'medal_rank_1': getSource(require('../../screens/money-maker/assets/medal-rank-1.webp')),
  'medal_rank_2': getSource(require('../../screens/money-maker/assets/medal-rank-2.webp')),
  'medal_rank_3': getSource(require('../../screens/money-maker/assets/medal-rank-3.webp')),
  'money_maker_gold_ring': getSource(require('../../screens/money-maker/assets/money-maker-gold-ring.webp')),
  'money_maker_silver_ring': getSource(require('../../screens/money-maker/assets/money-maker-silver-ring.webp')),
  'money_maker_bronze_ring': getSource(require('../../screens/money-maker/assets/money-maker-bronze-ring.webp')),
  'silver_label': getSource(require('../../screens/money-maker/assets/silver-label.webp')),
  'bronze_label': getSource(require('../../screens/money-maker/assets/bronze-label.webp')),
  'gold_label': getSource(require('../../screens/money-maker/assets/gold-label.webp')),
  'image_chip_icon': getSource(require('../../components/header-add-cash-button/assets/chip.webp')),
  'image_no_notifications': getSource(require('../../screens/app-inbox/assets/no-notifications.webp')),

  'image_transfer_winnings': getSource(require('../../screens/poker-tables/poker-table-view/assets/transfer-winnings.webp')),
  'image_double_arrow': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-transfer-winnings/assets/double-arrow.webp')
  ),

  // Missions
  'image_missions_money_bag': getSource(require('../../components/missions/assets/money-bag.webp')),
  'image_missions_target_icon': getSource(require('../../components/missions/assets/missions-target.webp')),
  'image_missions_coins_icon': getSource(require('../../components/missions/assets/missions-coins.webp')),
  'image_missions_screen_bg': getSource(require('../../screens/missions/assets/missions-bg.webp')),
  'image_missions_rewards_bg': getSource(require('../../screens/missions/assets/reward-bg.webp')),
  'image_missions_progress_card': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/missions-progress-bg.webp')
  ),
  'image_missions_congrats_card': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/missions-congrats-bg.webp')
  ),
  'image_missions_coin': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-missions/assets/mission-coin.webp')),
  'image_mission_dart': getSource(require('../../screens/lobby-drawer/assets/mission-dart.webp')),
  'image_mission_dart_light': getSource(require('../../screens/lobby-drawer/assets/mission-dart-light.webp')),
  'image_no_missions': getSource(require('../../screens/missions/assets/no-missions.webp')),

  // Raise A Bug Images
  'image_technical_issue': getSource(require('../../screens/raise-a-bug/components/raise-a-bug-category-list/assets/technical-issue.webp')),
  'image_unfair_gameplay': getSource(require('../../screens/raise-a-bug/components/raise-a-bug-category-list/assets/unfair-gameplay.webp')),
  'image_report_issue': getSource(require('../../screens/raise-a-bug/components/raise-a-bug-ingress-button/assets/report-issue.webp')),
  'image_success_icon': getSource(require('../../screens/raise-a-bug/assets/success.webp')),
  'image_failed_icon': getSource(require('../../screens/raise-a-bug/assets/error.webp')),
  'image_warning_icon': getSource(require('../../screens/raise-a-bug/assets/warning.webp')),

  // refer a friend
  'image_reward_icon': getSource(require('../../screens/raf-with-referral/assets/reward-icon.webp')),
  'image_clock_icon': getSource(require('../../screens/raf-with-referral/assets/clock.webp')),
  'image_cash_icon': getSource(require('../../screens/raf-with-referral/assets/cash.webp')),
  'image_whatsapp': getSource(require('../../screens/raf-with-referral/assets/whatsapp.webp')),
  'image_contacts': getSource(require('../../screens/raf-with-referral/assets/contacts.webp')),
  'image_blue_share': getSource(require('../../screens/raf-with-referral/assets/share.webp')),
  'image_white_share': getSource(require('../../screens/raf-with-referral/assets/share-white.webp')),
  'image_connector': getSource(require('../../screens/raf-with-referral/assets/connector.webp')),
  'image_player_single': getSource(require('../../screens/raf-without-referral/assets/player.webp')),
  'image_player_two': getSource(require('../../screens/raf-without-referral/assets/player-two.webp')),
  'image_player_three': getSource(require('../../screens/raf-without-referral/assets/player-three.webp')),
  'image_player_multi': getSource(require('../../screens/raf-without-referral/assets/player-multi.webp')),
  'image_down_arrow': getSource(require('../../screens/raf-without-referral/assets/down-arrow.webp')),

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

  // Tournament Winners
  'image_amount_background': getSource(require('../../screens/tournament-winners/assets/amount-background.webp')),
  'image_winner_header': getSource(require('../../screens/tournament-winners/assets/winner-header.webp')),
  'image_winner_card_bg': getSource(require('../../screens/tournament-winners/assets/winner-card-background.webp')),
  'image_champion_header': getSource(require('../../screens/tournament-winners/assets/champion-header.webp')),
  'image_deal': getSource(require('../../screens/tournament-winners-final-table/assets/deal.webp')),
  'image_ipm_logo': getSource(require('../../screens/tournament-winners/assets/ipm-logo.webp')),
  'image_profile_last_item': getSource(require('../../screens/tournament-winners/assets/profile-circles.webp')),
  'image_ipm_main_bg': getSource(require('../../screens/tournament-winners/assets/background.webp')),
  'image_ipm_main_bg_header': getSource(require('../../screens/tournament-winners/assets/header.webp')),
  'image_gradient_arrow': getSource(require('../../screens/tournament-winners/assets/gradient-arrow.webp')),
  'image_gradient_divider': getSource(require('../../screens/tournament-winners/assets/gradient-divider.webp')),
  'image_profile_share': getSource(require('../../screens/tournament-winners/assets/ipm-share-icon.webp')),
  'image_final_table_screen_bg': getSource(require('../../screens/tournament-winners-final-table/assets/final-table-bg.webp')),
  'image_last_card_data': getSource(require('../../screens/tournament-winners/assets/last-card-data.webp')),
  'image_ipm_no_internet': getSource(require('../../screens/tournament-winners/assets/something-went-wrong-ipm.webp')),

  // GOAT Winners
  'image_goat_header': getSource(require('../../screens/goat-winners/assets/bg-top.webp')),
  'image_goat_main': getSource(require('../../screens/goat-winners/assets/bg-bottom.webp')),
  'image_goat_card': getSource(require('../../screens/goat-winners/assets/card-bg.webp')),
  'image_goat_amount_bg': getSource(require('../../screens/goat-winners/assets/divider.webp')),
  'image_goat_gradient_divider': getSource(require('../../screens/goat-winners/assets/decorative-divider.webp')),
  'image_goat_bg': getSource(require('../../screens/goat-winners/assets/goat-bg.webp')),
  'image_goat_share': getSource(require('../../screens/goat-winners/assets/goat-share.webp')),
  'image_goat_summary_bg': getSource(require('../../screens/goat-winners/assets/goat-summary-bg.webp')),
  'image_goat_summary_header': getSource(require('../../screens/goat-winners/assets/goat-summary-header.webp')),
  'image_goat_rank_one': getSource(require('../../screens/goat-winners/assets/goat-rank-one.webp')),
  'image_goat_rank_two': getSource(require('../../screens/goat-winners/assets/goat-rank-two.webp')),
  'image_goat_rank_three': getSource(require('../../screens/goat-winners/assets/goat-rank-three.webp')),
  'image_goat_rank_four': getSource(require('../../screens/goat-winners/assets/goat-rank-four.webp')),
  'image_goat_rank_five': getSource(require('../../screens/goat-winners/assets/goat-rank-five.webp')),
  'image_goat_rank_six': getSource(require('../../screens/goat-winners/assets/goat-rank-six.webp')),
  'image_goat_rank_seven': getSource(require('../../screens/goat-winners/assets/goat-rank-seven.webp')),
  'image_goat_rank_eight': getSource(require('../../screens/goat-winners/assets/goat-rank-eight.webp')),
  'image_goat_rank_summary': getSource(require('../../screens/goat-winners/assets/goat-summary.webp'))
}
