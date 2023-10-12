import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import { cardImages } from './images-poker-cards'

const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

const APP_STATIC_IMAGE_URL = config.STATIC_IMAGE_CONFIG_BASE_URL

export const remoteImages = {
  'image_desk_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-1.webp`),
  'image_desk_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-2.webp`),
  'image_desk_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-3.webp`),
  'image_desk_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-4.webp`),
  'image_desk_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-5.webp`),
  'image_desk_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-6.webp`),
  'image_background_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-1.webp`),
  'image_background_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-2.webp`),
  'image_background_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-3.webp`),
  'image_background_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-4.webp`),
  'image_background_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-5.webp`),
  'image_background_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-6.webp`),
  'image_background_tourney_0': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-0.webp`),
  'image_background_tourney_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-1.webp`),
  'image_background_tourney_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-2.webp`),
  'image_background_tourney_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-3.webp`),
  'image_background_tourney_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-4.webp`),
  'image_background_tourney_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-5.webp`),
  'image_background_tourney_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-6.webp`),
  'image_background_tourney_7': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-7.webp`),
  'image_background_tourney_8': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-8.webp`),
  'image_background_tourney_9': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-9.webp`),
  'image_background_tourney_10': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-10.webp`),
  'image_background_tourney_11': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-11.webp`),
  'image_background_tourney_12': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-12.webp`),
  'image_background_tourney_13': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-13.webp`),
  'image_background_tourney_14': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-14.webp`),
  'image_background_tourney_15': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-15.webp`),
  'image_background_tourney_16': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-16.webp`),
  'image_background_tourney_17': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-17.webp`),
  'image_background_tourney_zoom': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-zoom-1.webp`),
  'image_background_tourney_aof': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-aof-1.webp`),
  'image_background_tutorial_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tutorial-1.webp`),
  'image_desk_tourney_0': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-0.webp`),
  'image_desk_tourney_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-1.webp`),
  'image_desk_tourney_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-2.webp`),
  'image_desk_tourney_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-3.webp`),
  'image_desk_tourney_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-4.webp`),
  'image_desk_tourney_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-5.webp`),
  'image_desk_tourney_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-6.webp`),
  'image_desk_tourney_7': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-7.webp`),
  'image_desk_tourney_8': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-8.webp`),
  'image_desk_tourney_9': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-9.webp`),
  'image_desk_tourney_10': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-10.webp`),
  'image_desk_tourney_11': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-11.webp`),
  'image_desk_tourney_12': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-12.webp`),
  'image_desk_tourney_13': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-13.webp`),
  'image_desk_tourney_14': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-14.webp`),
  'image_desk_tourney_15': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-15.webp`),
  'image_desk_tourney_16': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-16.webp`),
  'image_desk_tourney_17': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-17.webp`),
  'image_desk_tourney_zoom': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-zoom-1.webp`),
  'image_desk_tourney_aof': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-aof-1.webp`),
  'image_desk_tutorial_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tutorial-1.webp`),
  'image_table_preview_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-1.webp`),
  'image_table_preview_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-2.webp`),
  'image_table_preview_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-3.webp`),
  'image_table_preview_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-4.webp`),
  'image_table_preview_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-5.webp`),
  'image_table_preview_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-preview-6.webp`),
  'image_table_thumb_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-1.webp`),
  'image_table_thumb_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-2.webp`),
  'image_table_thumb_3': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-3.webp`),
  'image_table_thumb_4': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-4.webp`),
  'image_table_thumb_5': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-5.webp`),
  'image_table_thumb_6': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/theme-previews/table-thumb-6.webp`),
  'my_career_header_bg_image': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/assets/game-profile/career-header-image.webp`),

  // Bad Beat Counter Images
  'image_run_score_0.424': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.424.webp`),
  'image_run_score_0.474': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.474.webp`),
  'image_run_score_0.524': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.524.webp`),
  'image_run_score_0.574': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.574.webp`),
  'image_run_score_0.649': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.649.webp`),
  'image_run_score_0.749': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.749.webp`),
  'image_run_score_0.849': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.849.webp`),
  'image_run_score_0.949': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-0.949.webp`),
  'image_run_score_1.049': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.049.webp`),
  'image_run_score_1.149': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.149.webp`),
  'image_run_score_1.249': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.249.webp`),
  'image_run_score_1.349': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.349.webp`),
  'image_run_score_1.424': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.424.webp`),
  'image_run_score_1.474': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.474.webp`),
  'image_run_score_1.524': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.524.webp`),
  'image_run_score_1.554': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.554.webp`),
  'image_run_score_1.555': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/run-meter/run-score-1.555.webp`),
  'image_bad_beat_video_thumbnail': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/common/bad-beat-video-thumbnail.webp`),
  'image_run_meter_video_thumbnail': getRemoteSource(`${APP_STATIC_IMAGE_URL}assets/bad-beat-counter/common/run-meter-video-thumbnail.webp`),
}

export const images = {
  ...remoteImages,
  ...cardImages,
  'image_avatar_1': getSource(require('../../components/icon-avatar/assets/avatar-1.webp')),
  'image_avatar_2': getSource(require('../../components/icon-avatar/assets/avatar-2.webp')),
  'image_avatar_3': getSource(require('../../components/icon-avatar/assets/avatar-3.webp')),
  'image_avatar_4': getSource(require('../../components/icon-avatar/assets/avatar-4.webp')),
  'image_avatar_5': getSource(require('../../components/icon-avatar/assets/avatar-5.webp')),
  'image_avatar_6': getSource(require('../../components/icon-avatar/assets/avatar-6.webp')),
  'image_avatar_7': getSource(require('../../components/icon-avatar/assets/avatar-7.webp')),
  'image_avatar_8': getSource(require('../../components/icon-avatar/assets/avatar-8.webp')),
  'image_avatar_9': getSource(require('../../components/icon-avatar/assets/avatar-9.webp')),
  'image_avatar_10': getSource(require('../../components/icon-avatar/assets/avatar-10.webp')),
  'image_avatar_11': getSource(require('../../components/icon-avatar/assets/avatar-11.webp')),
  'image_avatar_12': getSource(require('../../components/icon-avatar/assets/avatar-12.webp')),
  'image_avatar_13': getSource(require('../../components/icon-avatar/assets/avatar-13.webp')),
  'image_avatar_14': getSource(require('../../components/icon-avatar/assets/avatar-14.webp')),
  'image_avatar_15': getSource(require('../../components/icon-avatar/assets/avatar-15.webp')),
  'image_avatar_16': getSource(require('../../components/icon-avatar/assets/avatar-16.webp')),
  'image_avatar_17': getSource(require('../../components/icon-avatar/assets/avatar-17.webp')),
  'image_avatar_18': getSource(require('../../components/icon-avatar/assets/avatar-18.webp')),
  'image_avatar_19': getSource(require('../../components/icon-avatar/assets/avatar-19.webp')),
  'image_avatar_20': getSource(require('../../components/icon-avatar/assets/avatar-20.webp')),
  'image_avatar_21': getSource(require('../../components/icon-avatar/assets/avatar-21.webp')),
  'image_avatar_22': getSource(require('../../components/icon-avatar/assets/avatar-22.webp')),
  'image_avatar_23': getSource(require('../../components/icon-avatar/assets/avatar-23.webp')),
  'image_avatar_24': getSource(require('../../components/icon-avatar/assets/avatar-24.webp')),
  'image_avatar_25': getSource(require('../../components/icon-avatar/assets/avatar-25.webp')),
  'image_avatar_26': getSource(require('../../components/icon-avatar/assets/avatar-26.webp')),
  'image_avatar_27': getSource(require('../../components/icon-avatar/assets/avatar-27.webp')),
  'image_avatar_28': getSource(require('../../components/icon-avatar/assets/avatar-28.webp')),
  'image_avatar_29': getSource(require('../../components/icon-avatar/assets/avatar-29.webp')),
  'image_avatar_30': getSource(require('../../components/icon-avatar/assets/avatar-30.webp')),
  'image_avatar_31': getSource(require('../../components/icon-avatar/assets/avatar-31.webp')),
  'image_avatar_32': getSource(require('../../components/icon-avatar/assets/avatar-32.webp')),
  'tutorial_image_avatar_101': getSource(require('../../components/icon-avatar/assets/tutorial-avatar-1.webp')),
  'tutorial_image_avatar_102': getSource(require('../../components/icon-avatar/assets/tutorial-avatar-2.webp')),
  'tutorial_image_avatar_103': getSource(require('../../components/icon-avatar/assets/tutorial-avatar-3.webp')),
  'tutorial_image_avatar_104': getSource(require('../../components/icon-avatar/assets/tutorial-avatar-4.webp')),
  'tutorial_image_avatar_105': getSource(require('../../components/icon-avatar/assets/tutorial-avatar-5.webp')),
  'image_door': getSource(require('../../screens/app-debug/assets/door.webp')),
  'image_mode_prod': getSource(require('../../screens/app-debug/assets/mode-prod.webp')),
  'image_mode_stage': getSource(require('../../screens/app-debug/assets/mode-stage.webp')),
  'image_mode_test': getSource(require('../../screens/app-debug/assets/mode-test.webp')),
  'image_ready': getSource(require('../../screens/app-debug/assets/ready.webp')),
  'image_storybook': getSource(require('../../screens/app-debug/assets/storybook.webp')),
  'image_password': getSource(require('../../screens/drawer-account-security/assets/password.png')),
  'image_playing_cards': getSource(require('../../screens/drawer-leaderboard/assets/playing-cards/playing_cards.webp')),
  'image_suit': getSource(require('../../screens/drawer-leaderboard/assets/suit/suit.webp')),
  'claimed_bg_confetti': getSource(require('../../screens/ftd-bonus-details/assets/Confetti.png')),
  'image_leaderboard_stats_background': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/background.webp'),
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
  'mid-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/mid-stake-container/mid-stake-container.webp')),
  'high-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/high-stake-container/high-stake-container.webp')),
  'vip-stake-container': getSource(require('../../screens/drawer-leaderboard/assets/vip-stake-container.webp')),
  'vip_stake_list_back': getSource(require('../../screens/drawer-leaderboard/assets/vip-list-item-back.webp')),
  'image_vip_congrats_backdrop': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/vip-congrats-backdrop.webp'),
  ),
  'image_shining_star': getSource(require('../../screens/drawer-leaderboard/assets/star-shine.webp')),
  'image_leaderboard_stats_active_badge': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-user-stats/assets/active-badge.png'),
  ),

  'image_cash_games_buy_in_icon': getSource(require('../../screens/drawer-my-tickets/assets/cash-games-buy-in-icon.png')),
  'image_guest_auto_logout': getSource(require('../../screens/guest-screens/guest-auto-logout/assets/guest-auto-logout.png')),
  'image_pokerbaazi_logo': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/pokerbaazi-logo.webp')),
  'image_alarm_clock': getSource(require('../../screens/home-tourney-details/assets/alarm-clock.png')),
  'image_game_cards': getSource(require('../../screens/home-tourney-details/assets/game-cards.png')),
  'image_games_chip': getSource(require('../../screens/home-tourney-details/assets/games-chip.webp')),
  'image_games_tournament_prize': getSource(require('../../components/common-assets/tournament-prize-icon.webp')),
  'image_games_tournament_entry': getSource(require('../../components/common-assets/tournament-entry-icon.webp')),
  'image_games_tournament_players': getSource(require('../../components/common-assets/tournament-players-icon.webp')),
  'image_games_rupee': getSource(require('../../components/common-assets/rupee.webp')),
  'image_games_recommended': getSource(require('../../components/common-assets/recommended.webp')),
  'image_goblet_bronze': getSource(require('../../screens/home-tourney-details/assets/goblet-bronze.png')),
  'image_goblet_gold': getSource(require('../../screens/home-tourney-details/assets/goblet-gold.png')),
  'image_goblet_silver': getSource(require('../../screens/home-tourney-details/assets/goblet-silver.png')),
  'image_money': getSource(require('../../screens/home-tourney-details/assets/money.png')),
  'image_question': getSource(require('../../screens/home-tourney-details/assets/question.png')),
  'image_satellites': getSource(require('../../screens/home-tourney-details/assets/satellites.png')),
  'image_star': getSource(require('../../screens/home-tourney-details/assets/star.png')),
  'image_tables': getSource(require('../../screens/home-tourney-details/assets/tables.png')),
  'image_table_link': getSource(require('../../components/common-assets/table-link-image.webp')),
  'light_bulb': getSource(require('../../screens/home-tourney-details/assets/light-bulb.png')),
  'image_bug': getSource(require('../../screens/lobby-drawer/assets/bug.webp')),
  'image_bounty_won': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/bounty-won-image.png')),
  'image_bounty_ko': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/bounty-knocked-out-image.png')),
  'image_tournament_rank': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/tournament-rank-image.png'),
  ),
  'image_winner_ticket': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/winner-ticket.png')),
  'image_refund_background': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/refund-background.webp')),
  'image_refund_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-winner/assets/refund-icon.png')),
  'image_checkbox_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-remove-chips/assets/checkbox-icon.png')),
  'image_chips': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-buy-in/assets/chips.png')),
  'image_stats': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-stats/assets/stats.png')),
  'image_stats_outer_ring': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-stats/assets/outer-ring.webp')),
  'image_checkbox': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-menu/assets/checkbox.png')),
  'image_user_level': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-menu/assets/user-level.png')),
  'image_color_tick_game_table': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/color-tick-game-table.png'),
  ),
  'image_edit_avatar': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/edit-avatar.png')),
  'image_no_color': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/notes-no-color.png')),
  'image_thumb_slider_gameplay': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-topup/assets/thumb-slilder-gameplay.png'),
  ),

  'image_narrator': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/narrator.webp')),
  'image_narrator_text_chip': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/text-chip.webp')),
  'image_dealer_button_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-narrator-text/assets/dealer-button.webp'),
  ),
  'image_review_hand_ranking': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-review-hand-ranking/assets/hand-ranking-background.webp'),
  ),
  'image_right_arrow_tooltip': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/right-arrow-tooltip.png'),
  ),
  'image_left_arrow_tooltip': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/left-arrow-tooltip.png'),
  ),
  'image_up_arrow_tooltip': getSource(require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/up-arrow-tooltip.png')),
  'image_tap_to_celebrate': getSource(require('../../screens/poker-tables/poker-modals/poker-tooltip-modal/assets/tap-to-celebrate.png')),
  'image_shadow_card': getSource(require('../../components/icon-card/assets/shadow/card-shadow.png')),
  'image_card_placeholder': getSource(require('../../components/icon-card/assets/shadow/card-placeholder.png')),
  'image_bonus_kyc': getSource(require('../../components/bonus-modal/assets/bonus-kyc.png')),
  'image_bonus_cash': getSource(require('../../components/bonus-modal/assets/bonus-cash.png')),
  'image_checkbox_checked': getSource(require('../../components/rn-elements/assets/checked.png')),
  'image_checkbox_unchecked': getSource(require('../../components/rn-elements/assets/unchecked.png')),
  'image_aof_allin_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-allin-button.webp'),
  ),
  'image_aof_allin_button_pressed': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-allin-button-pressed.webp'),
  ),
  'image_aof_fold_button': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-fold-button.webp'),
  ),
  'image_aof_fold_button_pressed': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-action/assets/aof-fold-button-pressed.webp'),
  ),
  'image_aof_allin_tile': getSource(require('../../components/game-list/all-in-or-fold/aof-game-list-item/assets/aof-tile-allin.webp')),
  'image_aof_fold_tile': getSource(require('../../components/game-list/all-in-or-fold/aof-game-list-item/assets/aof-tile-fold.webp')),
  'image_aof_buyin_bg': getSource(require('../../screens/home-cash-games/components/aof-buy-in-modal/assets/aof-buy-in-bg.webp')),

  'image_pay_amazon': getSource(require('../../screens/cashier-add-cash-method/assets/amazon-pay-round.webp')),
  'image_axis': getSource(require('../../screens/cashier-add-cash-method/assets/axis.webp')),
  'image_pay_bhim': getSource(require('../../screens/cashier-add-cash-method/assets/bhim-round.webp')),
  'image_delete_icon': getSource(require('../../screens/cashier-add-cash-method/assets/delete-icon.webp')),
  'image_pay_federal': getSource(require('../../screens/cashier-add-cash-method/assets/federal-bank.webp')),
  'image_pay_generic_upi': getSource(require('../../screens/cashier-add-cash-method/assets/generic-upi-round.webp')),
  'image_pay_generic_wallet': getSource(require('../../screens/cashier-add-cash-method/assets/generic-wallet-round.webp')),
  'image_gpay': getSource(require('../../screens/cashier-add-cash-method/assets/gpay.webp')),
  'image_icici': getSource(require('../../screens/cashier-add-cash-method/assets/icici.webp')),
  'image_indian': getSource(require('../../screens/cashier-add-cash-method/assets/indian-bank.webp')),
  'image_indusind': getSource(require('../../screens/cashier-add-cash-method/assets/indusind-bank.webp')),
  'image_kotak': getSource(require('../../screens/cashier-add-cash-method/assets/kotak.webp')),
  'image_mobikwik': getSource(require('../../screens/cashier-add-cash-method/assets/mobikwik.webp')),
  'image_pay_airtel': getSource(require('../../screens/cashier-add-cash-method/assets/pay-airtel-round.webp')),
  'image_pay_cred': getSource(require('../../screens/cashier-add-cash-method/assets/pay-cred-round.webp')),
  'image_pay_freecharge': getSource(require('../../screens/cashier-add-cash-method/assets/pay-freecharge-round.webp')),
  'image_pay_gpay': getSource(require('../../screens/cashier-add-cash-method/assets/pay-gplay-round.webp')),
  'image_pay_imobile': getSource(require('../../screens/cashier-add-cash-method/assets/pay-imobile.webp')),
  'image_pay_jio': getSource(require('../../screens/cashier-add-cash-method/assets/pay-jio-round.webp')),
  'image_pay_ola': getSource(require('../../screens/cashier-add-cash-method/assets/pay-ola-round.webp')),
  'image_pay_paytm': getSource(require('../../screens/cashier-add-cash-method/assets/pay-paytm-round.webp')),
  'image_pay_payzapp': getSource(require('../../screens/cashier-add-cash-method/assets/pay-payzapp-round.webp')),
  'image_phonepe': getSource(require('../../screens/cashier-add-cash-method/assets/phonepe.webp')),
  'image_pay_yespay': getSource(require('../../screens/cashier-add-cash-method/assets/pay-yespay-round.webp')),
  'image_paytm': getSource(require('../../screens/cashier-add-cash-method/assets/paytm.webp')),
  'image_pay_phonepe': getSource(require('../../screens/cashier-add-cash-method/assets/pay-phonepe-round.webp')),
  'image_sbi': getSource(require('../../screens/cashier-add-cash-method/assets/sbi.webp')),
  'image_pay_whatsapp': getSource(require('../../screens/cashier-add-cash-method/assets/whatsapp-round.webp')),
  'image_yes': getSource(require('../../screens/cashier-add-cash-method/assets/yes.webp')),
  'image_generic_bank': getSource(require('../../screens/cashier-add-cash/assets/generic-bank.webp')),
  'image_generic_bank_dark': getSource(require('../../screens/cashier-add-cash/assets/generic-bank-dark.png')),

  'image_Care': getSource(require('../../screens/cashier-responsible-gaming/assets/care/Care.png')),
  'image_cash': getSource(require('../../screens/drawer-hand-history/assets/cash/cash.png')),
  'image_coin': getSource(require('../../screens/drawer-hand-history/assets/coin/coin.png')),
  'image_total_winnings': getSource(require('../../screens/drawer-leaderboard-user-model/assets/total-winnings/total-winnings.png')),
  'image_buy_in': getSource(require('../../screens/home-tourney-details/assets/buy-in/buy-in.png')),
  'image_buy_in_icon': getSource(require('../../screens/drawer-my-tickets-details/components/list-item/assets/buy-in-icon.png')),
  'image_cash_games_blinds_icon': getSource(
    require('../../components/game-list/cash-games/cash-game-list-item/assets/cash-games-blinds-icon.png'),
  ),
  'image_cash_games_players_icon': getSource(
    require('../../components/game-list/cash-games/cash-game-list-item/assets/cash-games-players-icon.png'),
  ),
  'image_money_earned': getSource(require('../../screens/lobby-more-refer-a-friend/friends-invited/assets/money-earned/money-earned.png')),
  'image_cup': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/cup.png'),
  ),
  'image_first_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/first-prize-icon.webp'),
  ),
  'image_next_prize': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-mini-tourney/components/tourney-header/assets/next-prize-icon.webp'),
  ),
  'image_table_switch_active': getSource(
    require('../../screens/poker-tables/poker-table-main/components/tabs/assets/table-switch-active.png'),
  ),
  'image_table_switch_normal': getSource(
    require('../../screens/poker-tables/poker-table-main/components/tabs/assets/table-switch-normal.png'),
  ),

  'image_leaderboard_daily_winnings_banner': getSource(require('../../components/leaderboard-daily-winnings/assets/banner-icon.png')),
  'image_leaderboard_daily_winnings_no_winning': getSource(require('../../components/leaderboard-daily-winnings/assets/no-winnings.png')),
  'image_leaderboard_daily_winnings_background': getSource(
    require('../../components/leaderboard-daily-winnings/assets/leaderboard-homepage-bg.png'),
  ),
  'image_leaderboard_background_blue': getSource(require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-blue.webp')),
  'image_leaderboard_background_green': getSource(require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-green.webp')),
  'image_leaderboard_background_purple': getSource(
    require('../../components/leaderboard-daily-winnings/assets/leaderboard-bg-purple.webp'),
  ),

  'image_tourney_cup': getSource(require('../../screens/lobby-winners/assets/tourney-icon/tourney-icon.png')),

  'emoji_image_0': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-0.webp'),
  ),
  'emoji_image_1': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-1.webp'),
  ),
  'emoji_image_2': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-2.webp'),
  ),
  'emoji_image_3': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-3.webp'),
  ),
  'emoji_image_4': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-4.webp'),
  ),
  'emoji_image_5': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-5.webp'),
  ),
  'emoji_image_6': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-6.webp'),
  ),
  'emoji_image_7': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-7.webp'),
  ),
  'emoji_image_8': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-8.webp'),
  ),
  'emoji_image_9': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-9.webp'),
  ),
  'emoji_image_10': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-10.webp'),
  ),
  'emoji_image_11': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-11.webp'),
  ),
  'emoji_image_12': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-12.webp'),
  ),
  'emoji_image_13': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-13.webp'),
  ),
  'emoji_image_14': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-14.webp'),
  ),
  'emoji_image_16': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-16.webp'),
  ),
  'emoji_image_17': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-17.webp'),
  ),
  'emoji_image_18': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-18.webp'),
  ),
  'emoji_image_19': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-19.webp'),
  ),
  'emoji_image_20': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-20.webp'),
  ),
  'emoji_image_21': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-21.webp'),
  ),
  'emoji_image_22': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-22.webp'),
  ),
  'emoji_image_23': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-23.webp'),
  ),
  'emoji_image_24': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-24.webp'),
  ),
  'emoji_image_25': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-25.webp'),
  ),
  'emoji_image_26': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-26.webp'),
  ),
  'emoji_image_27': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-27.webp'),
  ),
  'emoji_image_28': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-28.webp'),
  ),
  'emoji_image_29': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-29.webp'),
  ),
  'emoji_image_30': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-30.webp'),
  ),
  'emoji_image_31': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-31.webp'),
  ),
  'emoji_image_32': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-32.webp'),
  ),
  'emoji_image_33': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-33.webp'),
  ),
  'emoji_image_34': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-34.webp'),
  ),
  'emoji_image_35': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-35.webp'),
  ),
  'emoji_image_36': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-36.webp'),
  ),
  'emoji_image_37': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-37.webp'),
  ),

  'emoji_image_100': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-100.webp'),
  ),
  'emoji_image_101': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-101.webp'),
  ),
  'emoji_image_102': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-102.webp'),
  ),
  'emoji_image_103': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-103.webp'),
  ),
  'emoji_image_104': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-104.webp'),
  ),
  'emoji_image_105': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-105.webp'),
  ),
  'emoji_image_106': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-106.webp'),
  ),
  'emoji_image_107': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-107.webp'),
  ),
  'emoji_image_108': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-108.webp'),
  ),
  'emoji_image_109': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-109.webp'),
  ),
  'emoji_image_110': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-110.webp'),
  ),
  'emoji_image_111': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-111.webp'),
  ),
  'emoji_image_112': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-112.webp'),
  ),

  'emoji_image_new_tag': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/emoji-images/emoji-image-new-tag.webp'),
  ),

  'image_paper_plane': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/paper-plane.png')),
  'image_report_abuse': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-chat/assets/report-abuse.png')),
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
  'cash_background': getSource(require('../../screens/home-cash-games/assets/cash-background.webp')),
  'progress_drag_icon': getSource(require('../../components/linear-progress/assets/slider-drag-arrow.png')),
  'progress_drag_icon_dark': getSource(require('../../components/linear-progress/assets/slider-drag-arrow-dark.png')),
  'image_practice_poker': getSource(
    require('../../screens/poker-tables/poker-modals/poker-tutorial-first-hand-ending-modal/assets/practice-poker.webp'),
  ),
  'image_kudos': getSource(require('../../screens/poker-tables/poker-modals/poker-tutorial-second-hand-ending-modal/assets/kudos.webp')),
  'image_ribbon': getSource(require('../../components/custom-animated-button-with-lottie/assets/ribbon.png')),
  'image_arrow_forward': getSource(require('../../screens/start-tutorial/assets/arrow-forward.webp')),
  'image_start_tutorial_background': getSource(require('../../screens/start-tutorial/assets/start-tutorial-background.webp')),
  'image_learn_poker': getSource(require('../../screens/start-tutorial/assets/learn-poker.webp')),
  'image_flop_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/flop-placeholder.webp'),
  ),
  'image_turn_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/turn-placeholder.webp'),
  ),
  'image_river_placeholder': getSource(
    require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/river-placeholder.webp'),
  ),

  'image_all_active_icon': getSource(require('../../screens/home-tourney/assets/all-active-icon.png')),
  'image_nps_icon': getSource(require('../../screens/home-tourney/assets/nps-icon.png')),
  'image_ppl_icon': getSource(require('../../screens/home-tourney/assets/ppl-icon.png')),
  'image_satellites_icon': getSource(require('../../screens/home-tourney/assets/satellites-icon.png')),

  'image_tournament_icon': getSource(require('../../components/tourney-list-item/assets/tournament-default-icon.webp')),
  'image_satellite_icon': getSource(require('../../components/tourney-list-item/assets/tournament-ticket-icon.webp')),
  'image_bounty_icon': getSource(require('../../components/tourney-list-item/assets/tournament-bounty-icon.webp')),
  'image_multi_day_icon': getSource(require('../../components/tourney-list-item/assets/tournament-multi-day-icon.webp')),
  'image_timer_icon': getSource(require('../../components/tourney-list-item/assets/tournament-timer-icon.png')),
  'image_ribbon_lower': getSource(require('../../components/tourney-list-item/assets/ribbon-lower.png')),
  'image_ribbon_upper': getSource(require('../../components/tourney-list-item/assets/ribbon-upper.png')),
  'image_small_cup_icon': getSource(require('../../components/tourney-list-item/assets/small-cup-icon.png')),
  'image_ticket_icon': getSource(require('../../components/tourney-list-item/assets/ticket-icon.png')),

  'image_hand_starting': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/hand-starting-icon.png'),
  ),
  'image_no_money': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/no-money-icon.png')),
  'image_no_user': getSource(require('../../screens/home-tourney-details/assets/image-no-user.webp')),
  'image_in_the_money': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/in-the-money-icon.png'),
  ),
  'image_leaderboard_badge_one': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-one.png')),
  'image_leaderboard_badge_two': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-two.png')),
  'image_leaderboard_badge_three': getSource(require('../../screens/poker-special-series/leaderboard/assets/leaderboard-badge-three.png')),

  'image_play_icon': getSource(require('../../components/audio-player-component/assets/play.png')),
  'image_pause_icon': getSource(require('../../components/audio-player-component/assets/pause.png')),
  'image_nps_music_icon': getSource(require('../../screens/lobby-home/assets/special-anthem/nps-icon.webp')),
  'image_stats_total_cashes': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/stats-total-cashes.png'),
  ),
  'image_stats_tour_cashed': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/stats-tour-cashed.png'),
  ),
  'image_stats_tour_played': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/stats-tour-played.png'),
  ),
  'image_stats_tour_won': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-player-details/assets/stats-tour-won.png'),
  ),
  'image_maintenance_icon': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-tourney-message/assets/maintenance-icon.png'),
  ),
  'image_play_button': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/play-button.webp')),

  'image_diamond_reward_icon': getSource(require('../../screens/lobby-rewards/assets/diamond.png')),
  'image_ellipse_reward_icon': getSource(require('../../screens/lobby-rewards/assets/ellipse-bg-image.png')),
  'image_dollar_reward_icon': getSource(require('../../screens/lobby-rewards/assets/dollar.png')),
  'image_facebook_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/facebook.png')),
  'image_twitter_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/twitter.png')),
  'image_whatsapp_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/whatsapp.png')),
  'image_inverted_diamond_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/inverted-diamond.png'),
  ),
  'image_airpods_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/airpods.png')),
  'image_white_airpods_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/white-earpods.png')),
  'image_iPhone_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/iphone.png')),
  'image_exclusive_weekly_bonus_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/exclusive-weekly-bonus.webp'),
  ),
  'image_commission_balance_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/exclusive-commission-balance.png'),
  ),
  'image_grinders_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/grinders-series-fee-waiver.png'),
  ),
  'image_bank_roll_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/bankroll-series-fee-waiver.png'),
  ),
  'image_endboss_fee_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/endboss-fee-waiver.png'),
  ),
  'image_ppl_fee_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/ppl-generic-fee-waiver.png'),
  ),
  'image_powerups_reward_icon': getSource(require('../../screens/lobby-rewards/components/status-benefits/assets/power-up-icon.png')),
  'image_powerups_lock_reward_icon': getSource(
    require('../../screens/lobby-rewards/components/status-benefits/assets/power-ups-lock-icon.png'),
  ),
  'image_congratulations_reward_image': getSource(require('../../screens/lobby-rewards/assets/rewards-congratulations.webp')),
  'image_bonus_reward_image': getSource(require('../../screens/lobby-rewards/assets/bonus.png')),
  'image_cashback_reward_image': getSource(require('../../screens/lobby-rewards/assets/cashback.png')),
  'image_success_reward': getSource(require('../../screens/lobby-rewards/components/rewards-common-modal/assets/success-image.png')),
  'image_base_card_reward_image': getSource(require('../../screens/lobby-rewards/assets/base.png')),
  'image_sliver_card_reward_image': getSource(require('../../screens/lobby-rewards/assets/silver.png')),
  'image_gold_card_reward_image': getSource(require('../../screens/lobby-rewards/assets/gold.png')),
  'image_platinum_card_reward_image': getSource(require('../../screens/lobby-rewards/assets/platinum.png')),
  'image_black_card_reward_image': getSource(require('../../screens/lobby-rewards/assets/black.png')),
  'image_up_green_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-deal/assets/up-green-icon.png')),
  'image_down_red_icon': getSource(require('../../screens/poker-tables/poker-modals/poker-modal-deal/assets/down-red-icon.png')),
  'image_time_bomb': getSource(require('../../screens/home-sit-and-go/assets/time-bomb/time-bomb.png')),
  'image_first_position_win': getSource(require('../../screens/home-sit-and-go/assets/1st/1st.png')),
  'image_player': getSource(require('../../screens/home-sit-and-go/assets/player/player.png')),
  'image_sng_regular_speed': getSource(require('../../screens/home-sit-and-go/assets/regular-speed/h-turbo.png')),
  'image_sng_turbo_speed': getSource(require('../../screens/home-sit-and-go/assets/turbo/h-turbo.png')),
  'image_sng_hyper_turbo_speed': getSource(require('../../screens/home-sit-and-go/assets/hyper-turbo/hh-turbo.png')),
  'image_prize_ticket_icon': getSource(require('../../screens/home-sit-and-go/assets/prize-ticket/prize-ticket.png')),
  'image_kyc_failed_alert_icon': getSource(require('../../screens/drawer-kyc/assets/failed-step-kyc.png')),
  'image_kyc_pending_icon': getSource(require('../../screens/drawer-kyc/assets/pending.png')),
  'image_kyc_pending_next_icon': getSource(require('../../screens/drawer-kyc/assets/pending-next-step.png')),
  'image_kyc_done_icon': getSource(require('../../screens/drawer-kyc/assets/green-tick.png')),
  'image_payment_nudge_icon': getSource(require('../../screens/lobby-home/assets/transaction-icon/transaction-icon.webp')),
  'image_exclusive_ribbon_icon': getSource(require('../../screens/cashier-add-cash/assets/exclusive-ribbon/exclusive_bg.png')),
  'image_gift_card': getSource(require('../../screens/cashier-gift-card/assets/gift-card.webp')),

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

  'image_kyc_header_bank_icon': getSource(require('../../screens/drawer-kyc-stepwise/assets/kyc-header-bank.png')),
  'image_kyc_header_address_icon': getSource(require('../../screens/drawer-kyc-stepwise/assets/kyc-header-address.png')),
  'image_kyc_header_pan_icon': getSource(require('../../screens/drawer-kyc-stepwise/assets/kyc-header-pan.png')),
  'image_kyc_form_pan_address_icon': getSource(require('../../screens/drawer-kyc-stepwise/assets/kyc-form-pan-address.png')),
  'image_kyc_form_bank_icon': getSource(require('../../screens/drawer-kyc-stepwise/assets/kyc-form-bank.png')),
  'image_payment_verified': getSource(require('../../screens/drawer-kyc-stepwise/assets/verified.webp')),

  'image_refer_invite_banner': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/refer-invite-banner.png')),
  'image_code_copy': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/Copy.png')),
  'image_whatsapp_white': getSource(require('../../screens/lobby-more-refer-a-friend/invite-banner/assets/Whatsapp.png')),
  'images_arrow_right': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/arrow-right.webp')),
  'image_bonus_left': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/bonus-left.webp')),
  'image_byot': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/byot.webp')),
  'image_check_earnings': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/check-earnings.webp')),
  'image_earn_more': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/earn-more.webp')),
  'image_refer_invite_illustration': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/invite-friends-illustration.webp'),
  ),
  'image_refer_invite_left': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/invite-left.webp')),
  'image_more_merrier': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/more-merrier.webp')),
  'image_next_milestone': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/next-milestone.webp')),
  'image_refer_nudge_illustration': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/nudge-illustration.webp'),
  ),
  'image_refer_hiw_performance': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/performance-bonus.webp')),
  'image_share_icon': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/raf-share.webp')),
  'images_refer_kyc': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/refer-kyc.webp')),
  'image_refer_target': getSource(require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/refer-target.webp')),
  'image_withdrawable_earnings': getSource(
    require('../../screens/lobby-more-refer-a-friend/refer-&-earn/assets/withdrawable-earnings.webp'),
  ),
  'image_refer_nudge_icon': getSource(require('../../screens/lobby-more-refer-a-friend/friends-invited/assets/nudge-icon.png')),
  'image_reward_icon': getSource(require('../../screens/lobby-rewards/assets/refer-a-friend.png')),
  'image_flash_icon': getSource(require('../../screens/cashier-withdraw-funds-v2/assets/flash-icon.webp')),

  'image_placeholder': getSource(require('../../components/custom-native-components/assets/placeholder-image.jpg')),
  'image_placeholder_transparent': getSource(require('../../components/custom-native-components/assets/placeholder-image-transparent.png')),
  'image_placeholder_dark': getSource(require('../../screens/lobby-home/assets/placeholder-image/placeholder-image-dark.webp')),
  'image_placeholder_light': getSource(require('../../screens/lobby-home/assets/placeholder-image/placeholder-image-light.webp')),

  'image_satellite_step_satty': getSource(require('../../screens/home-tourney-satellite-explanation/assets/step-satty.webp')),
  'image_satellite_tickets': getSource(require('../../screens/home-tourney-satellite-explanation/assets/tickets.webp')),
  'image_satellite_multi_flight': getSource(require('../../screens/home-tourney-satellite-explanation/assets/multi-flight.webp')),
  'image_bulb': getSource(require('../../components/screen-blocker/assets/bulb.webp')),
  'baazi_fair_play': getSource(require('../../components/screen-blocker/assets/baazi-fair-play.webp')),
  'image_zoom_list': getSource(require('../../screens/home-cash-games/assets/zoom-card-icon.png')),
  'image_flash_logo': getSource(require('../../screens/home-cash-games/assets/flash-icon.webp')),
  'tick_circle': getSource(require('../../components/screen-blocker/assets/tick-circle.webp')),
  'image_aof_tag': getSource(require('../../screens/drawer-hand-history/assets/allin-fold/allin-fold-tag.webp')),

  'more_app_appearance_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-appearnace-icon.webp')),
  'more_game_settings_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-game-settings-icon.webp')),
  'more_app_updates_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-updates-icon.webp')),
  'more_app_music_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-app-music-icon.webp')),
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
  'more_how_to_play_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-how-to-play-icon.webp')),
  'more_fairplay_icon': getSource(require('../../screens/app-settings/app-settings-main/assets/more-fairplay-icon.webp')),
  'released_bonus': getSource(require('../../screens/ftd-bonus-details/assets/bonus-released.webp')),

  'image_confetti': getSource(require('../../components/how-to-card/assets/confetti.png')),
  'image_ftd_unlocked': getSource(require('../../components/how-to-card/assets/open-lock.png')),
  'image_ftd_poker_table': getSource(require('../../components/how-to-card/assets/poker-table.png')),
  'image_ftd_coins_cash': getSource(require('../../components/how-to-card/assets/coins-cash.png')),
  'image_ftd_casino': getSource(require('../../components/how-to-card/assets/casino-app.png')),
  'blinds': getSource(require('../../screens/ftd-bonus-details/assets/blinds.png')),
  'bonus_claimed_icon': getSource(require('../../screens/ftd-bonus-details/assets/bonus-claimed-icon.png')),
  'bonus_claimed_text': getSource(require('../../screens/ftd-bonus-details/assets/bonus-claimed-text.png')),
  'bonus_ledger_header_icon': getSource(require('../../screens/ftd-bonus-details/assets/bonus-ledger-header-icon.png')),
  'casino_chip': getSource(require('../../screens/ftd-bonus-details/assets/casino-chip.png')),
  'money': getSource(require('../../screens/ftd-bonus-details/assets/money.png')),
  'unlocked_bonus': getSource(require('../../screens/ftd-bonus-details/assets/unlocked-bonus.png')),
  'ftd_home_bg': getSource(require('../../components/ftd-bonus-tile-view/assets/ftd-bg.png')),
  'released': getSource(require('../../screens/ftd-bonus-details/assets/released.png')),
  'image_ftd_release': getSource(require('../../components/how-to-card/assets/image-ftd-release.png')),
  'my_career_score': getSource(require('../../screens/lobby-game-profile/assets/score.png')),
  'my_career_clock': getSource(require('../../screens/lobby-game-profile/assets/clock.png')),
  'image_turbo_tag_light': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-light.webp')),
  'image_turbo_tag_dark': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-dark.webp')),
  'image_turbo_tag_bg': getSource(require('../../screens/home-cash-games-item-modal/assets/turbo-tag-bg.webp')),
  'image_heads_up_tag_light': getSource(require('../../screens/home-cash-games-item-modal/assets/heads-up-tag-light.webp')),
  'image_heads_up_tag_dark': getSource(require('../../screens/home-cash-games-item-modal/assets/heads-up-tag-dark.webp')),

  'secure_check': getSource(require('../../screens/guest-screens/guest-login-credentials/assets/secure_check.png')),
  'signup_brand_logo': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/sign-up-brand-logo.webp')),
  'username_alert': getSource(require('../../screens/lobby-home/assets/alert/alert.webp')),
  'edit_username_home_tile_bg': getSource(require('../../components/update-username-tile-view/assets/edit_username_home_tile_bg.webp')),
  'username_update_success': getSource(require('../../screens/guest-screens/guest-reset-password-success/assets/verified.png')),
  'edit_icon': getSource(require('../../screens/lobby-drawer/assets/edit_icon.png')),
  'bonus_image': getSource(require('../../screens/post-signup-bonus/assets/bonus_image.png')),
  'circular_check': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/circular_check.webp')),
  'cancel_blue': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/cancel_blue.webp')),
  'how_to_play_tile_background': getSource(require('../../components/how-to-play-tile-view/assets/learn-video.webp')),
  'logo_pb': getSource(require('../../screens/guest-screens/guest-welcome/assets/pb-logo.png')),
  'logo_pb_white': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/pokerbaazi-logo-white.webp')),
  'logo_pb_blue_white': getSource(require('../../components/common-assets/pb-logo-blue-white.webp')),
  'logo_pb_blue_black': getSource(require('../../components/common-assets/pb-logo-blue-black.webp')),
  'logo_pb_white_white': getSource(require('../../components/common-assets/pb-logo-white-white.webp')),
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
  'image_8years': getSource(require('../../screens/loading-experience/assets/eight.webp')),
  'image_30lac': getSource(require('../../screens/loading-experience/assets/thirty.webp')),
  'image_one': getSource(require('../../screens/loading-experience/assets/three-hundred.webp')),

  'close_icon': getSource(require('../../components/video-home/assets/close-icon.webp')),
  'full_screen_icon': getSource(require('../../components/video-home/assets/full-screen-icon.webp')),

  'poker_school_intro_bg': getSource(require('../../screens/poker-school-intro/assets/poker-school-intro-bg.webp')),
  'poker_school_icon': getSource(require('../../screens/poker-school-intro/assets/poker-school-icon.webp')),
  'arrow_right_circle': getSource(require('../../screens/cashier-withdraw-funds/assets/arrow-right-circle.webp')),
  'withdraw_icon': getSource(require('../../screens/cashier-withdraw-funds/assets/withdraw-icon.webp')),
  'filter_icon': getSource(require('../../screens/cashier-coins-enquiry/assets/filter.webp')),
  'image_personalised_target': getSource(
    require('../../components/personalised-targets-profile-drawer-tile/assets/personalised-target.webp'),
  ),
  'image_target_icon': getSource(require('../../components/personalised-targets-profile-drawer-tile/assets/target-icon.webp')),
  'image_right_arrow_icon': getSource(require('../../components/personalised-targets-profile-drawer-tile/assets/right-target-arrow.webp')),
  'image_star_background': getSource(require('../../components/personalised-targets-bottom-modal/assets/star-background.webp')),
  'image_you_are_chosen': getSource(require('../../components/personalised-targets-bottom-modal/assets/you-are-chosen.webp')),
  'button_start_earning': getSource(require('../../components/personalised-targets-bottom-modal/assets/button-start-earning.webp')),
  'image_cash_icon': getSource(require('../../components/personalised-targets-bottom-modal/assets/target-cash-icon.webp')),
  'image_home_screen_tile': getSource(
    require('../../components/personalised-targets-home-screen-tile/components/home-screen-tile/assets/personalised-targets-home-screen-tile.webp'),
  ),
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
    require('../../screens/personalised-targets-expired-targets/assets/expired-target-milestone-bg.webp'),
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
  'image_coins_stack': getSource(
    require('../../components/personalised-targets-home-screen-tile/components/home-screen-tile/assets/coins-stack.webp'),
  ),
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
    require('../../screens/poker-tables/poker-modals/poker-modal-personalised-target/assets/arrow-forward.webp'),
  ),
  'image_learn_poker_hindi': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/learn-poker-hindi.webp'),
  ),
  'image_learn_poker_english': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/learn-poker-english.webp'),
  ),

  'image_gst_mask_background': getSource(require('../../screens/cashier-payment-status/assets/mask-group.webp')),
  'image_gst_mask_background_dark': getSource(require('../../screens/cashier-payment-status/assets/mask-group-dark.webp')),
  'tourney_item_background': getSource(require('../../screens/cashier-payment-status/assets/tourney-bg.webp')),
  'tourney_item_background_dark': getSource(require('../../screens/cashier-payment-status/assets/tourney-bg-dark.webp')),
  'image_deposit_success': getSource(require('../../screens/cashier-payment-status/assets/payment-success.png')),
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
  'image_award_cup': getSource(require('../../components/leaderboard-winnings/assets/award-cup/award-cup.png')),
  'image_green_cash': getSource(require('../../components/leaderboard-winnings/assets/green-cash/green-cash.png')),
  'image_blue_arrow_right': getSource(require('../../components/leaderboard-winnings/assets/blue-right-arrow/blue-right-arrow.png')),
  'image_gold_shield': getSource(require('../../components/leaderboard-winnings/assets/gold-shield/gold-shield.png')),
  'image_ranking_badge': getSource(require('../../components/leaderboard-winnings/assets/ranking-badge/ranking-badge.png')),
  'image_green_cash_notes': getSource(require('../../components/leaderboard-winnings/assets/green-cash-notes/green-cash-notes.png')),
  'image_profit_micro': getSource(require('../../screens/drawer-leaderboard/assets/profits-micro/profits_micro.webp')),
  'image_profit_low': getSource(require('../../screens/drawer-leaderboard/assets/profits-low/profits_low.webp')),
  'image_profit_mid': getSource(require('../../screens/drawer-leaderboard/assets/profits-mid/profits_mid.webp')),
  'image_profit_high': getSource(require('../../screens/drawer-leaderboard/assets/profits-high/profits_high.webp')),
  'leaderboard_button': getSource(require('../../screens/drawer-leaderboard/assets/leaderboard-button/leaderboard-button.webp')),
  'image_leaderboard_medal_1': getSource(require('../../screens/drawer-leaderboard/assets/gold-medal.webp')),
  'image_leaderboard_medal_2': getSource(require('../../screens/drawer-leaderboard/assets/silver-medal.webp')),
  'image_leaderboard_medal_3': getSource(require('../../screens/drawer-leaderboard/assets/bronze-medal.webp')),
  'image_micro_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/micro-stake-background/micro-stake-background.webp'),
  ),
  'image_low_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/low-stake-background/low-stake-background.webp'),
  ),
  'image_mid_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/mid-stake-background/mid-stake-background.webp'),
  ),
  'image_high_stake_background': getSource(
    require('../../screens/drawer-leaderboard/assets/high-stake-background/high-stake-background.webp'),
  ),
  'image_vip_stake_background': getSource(require('../../screens/drawer-leaderboard/assets/vip-stake-background.webp')),
  'image_user_rank_winning_micro': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-micro/user-rank-winning-micro.webp'),
  ),
  'image_user_rank_winning_low': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-low/user-rank-winning-low.webp'),
  ),
  'image_user_rank_winning_mid': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-mid/user-rank-winning-mid.webp'),
  ),
  'image_user_rank_winning_high': getSource(
    require('../../screens/drawer-leaderboard/assets/user-rank-winning-high/user-rank-winning-high.webp'),
  ),
  'image_user_rank_vip_backdrop': getSource(require('../../screens/drawer-leaderboard/assets/rank-item-vip-backdrop.webp')),
  'image_user_rank_winner_vip_backdrop': getSource(require('../../screens/drawer-leaderboard/assets/user-rank-vip-winner-backdrop.webp')),
  'image_blue_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/blue-oval-shape.webp'),
  ),
  'image_purple_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/purple-oval-shape.webp'),
  ),
  'image_dark_yellow_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/dark-yellow-oval-shape.webp'),
  ),
  'image_red_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/red-oval-shape.webp'),
  ),
  'image_vip_oval_shape': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/vip-oval-shape.webp'),
  ),
  'image_congratulations': getSource(
    require('../../screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/assets/congratulations.webp'),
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

  'image_extra_time': getSource(require('../../screens/poker-tables/poker-table-view/assets/extra-time-icon.png')),
  'show_rank': getSource(require('../../screens/poker-tables/poker-table-view/assets/rank.webp')),
  'show_card_icon': getSource(require('../../screens/poker-tables/poker-table-view/assets/show-card-icon.png')),
  'image_deal_icon': getSource(require('../../screens/poker-tables/poker-table-view/assets/deal-icon.png')),

  'image_sun_flare': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/sun-flare.png')),
  'image_divider': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/divider.png')),
  'image_rit_background': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-rit/assets/block-rit-background.png'),
  ),
  'image_winner_top_glow': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-winner/assets/winner-top-glow.png')),

  'image_dealer_button': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-dealer/assets/dealer/dealer-button.png'),
  ),
  'image_dealer_shadow': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-dealer-tutorial/assets/dealer/dealer-shadow.webp'),
  ),
  'image_chip_default': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip.png')),
  'image_chip_blue': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-blue.png')),
  'image_chip_maroon': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-maroon.png')),
  'image_chip_pink': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-pink.png')),
  'image_chip_purple': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-purple.png')),
  'image_chip_yellow': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-bank-chips/assets/chip-yellow.png')),
  'image_bounty_chip': getSource(
    require('../../screens/poker-tables/poker-table-view/blocks/block-player/bounty-chips/assets/bounty-icon.png'),
  ),

  'image_sitting_out': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/sitting-out.webp')),
  'image_disconnected': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/disconnected.webp')),
  'image_seat_plus': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-plus.png')),
  'image_seat_empty': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-empty.png')),
  'image_seat_reserved': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/seat-reserved.png')),
  'image_top_up': getSource(require('../../screens/poker-tables/poker-table-view/components/table-top-up-button/assets/top-up-icon.webp')),
  'image_remove_chips': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-remove-chips/assets/remove-chips-icon.png'),
  ),
  'image_table_leaderboard_icon': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-leaderboard-button/assets/image-leaderboard-icon.png'),
  ),
  'image_hand_strength_meter': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/hand-strength-meter.webp'),
  ),
  'image_highlighter': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/highlighter.webp'),
  ),
  'image_hand_strength_bg': getSource(
    require('../../screens/poker-tables/poker-modals/poker-modal-hand-strength-meter/assets/hand-strength-bg.webp'),
  ),

  'image_close': getSource(require('../../screens/poker-tables/poker-table-view-tutorial/components/table-close-button/assets/close.png')),
  'image_next_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-next-button/assets/next-arrow.png'),
  ),
  'image_prev_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-prev-button/assets/prev-arrow.png'),
  ),
  'image_play_gameplay_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-pause-button/assets/pause-button.png'),
  ),
  'image_pause_button': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/components/table-pause-button/assets/play-button.png'),
  ),
  'image_mute_button': getSource(require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/mute.png')),
  'image_unmute_button': getSource(require('../../screens/poker-tables/poker-modals/poker-table-tutorial-animations/assets/unmute.png')),
  'image_your_seat': getSource(require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-details/assets/your-seat.png')),
  'image_winner_background': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-winner/assets/background.webp')),
  'image_status_all_in': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-status/assets/all-in-triangle.webp')),
  'image-tutorial-seat-background': getSource(
    require('../../screens/poker-tables/poker-table-view-tutorial/blocks/block-player/assets/tutorial-seat-background.webp'),
  ),
  'image_player_blackout': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/blackout.webp')),
  'image_player_background': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/player.webp')),
  'image_timer_frame': getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-timing/assets/time-frame.png')),

  'image_nps_bottom_icon': getSource(require('../../components/nps-tab-bar-icon/assets/nps-bottom-icon.webp')),
  'image_nps_default_video_banner': getSource(require('../../screens/nps-home-screen/assets/default-video-banner.webp')),
  'image_nps_video_error': getSource(require('../../screens/nps-home-screen/assets/nps-video-error.webp')),
  'image_back_shadow': getSource(require('../../screens/nps-home-screen/assets/back-shadow.webp')),
  'image_popular_tournaments': getSource(require('../../screens/nps-home-screen/assets/popular-tournaments.webp')),
  'image_leaderboard_button': getSource(require('../../screens/nps-home-screen/assets/leaderboard-button.webp')),
  'image_schedule_button': getSource(require('../../screens/nps-home-screen/assets/schedule-button.webp')),
  'image_register_button': getSource(require('../../screens/nps-home-screen/assets/register-button.webp')),
  'image_glowing_tab': getSource(require('../../components/custom-animated-tab/assets/glowing-tab.webp')),
  'image_nps_podium_banner_1': getSource(require('../../screens/nps-leaderboard/assets/podium-banner-1.webp')),
  'image_nps_podium_banner_2': getSource(require('../../screens/nps-leaderboard/assets/podium-banner-2.webp')),
  'image_nps_podium_banner_3': getSource(require('../../screens/nps-leaderboard/assets/podium-banner-3.webp')),
  'image_nps_podium': getSource(require('../../screens/nps-leaderboard/assets/nps-podium.webp')),
  'image_ellipses': getSource(require('../../screens/nps-home-screen/assets/ellipse.webp')),
  'image_missions_money_bag': getSource(require('../../components/missions/assets/money-bag.webp')),
  'image_missions_target_icon': getSource(require('../../components/missions/assets/missions-target.webp')),
  'image_missions_coins_icon': getSource(require('../../components/missions/assets/missions-coins.webp')),
  'image_missions_screen_bg': getSource(require('../../components/missions/assets/missions-bg.webp')),
  'image_missions_trophy_icon': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-missions/assets/missions-trophy.webp'),
  ),
  'image_missions_earned_bg': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-missions/assets/missions-table-earned-money-bg.webp'),
  ),
  'image_missions_congrats_bg': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-missions/assets/missions-table-congratulations-bg.webp'),
  ),
  'image_missions_ingress_bg': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-missions/assets/missions-table-ingress-bg.webp'),
  ),
  'image_mission_dart': getSource(require('../../screens/lobby-drawer/assets/mission-dart.webp')),
  'image_mission_dart_light': getSource(require('../../screens/lobby-drawer/assets/mission-dart-light.webp')),
  'image_no_missions': getSource(require('../../screens/missions/assets/no-missions.webp')),
  'image_table_info': getSource(
    require('../../screens/poker-tables/poker-table-view/components/table-info-button/assets/table-info-icon.webp'),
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
    require('../../components/game-list/cash-games/cash-game-list-item/assets/leaderboard-icon.webp'),
  ),
  'image_app_launch_splash': getSource(require('../../screens/app-launch/app-launch-main/assets/splash-image.webp')),

  // CASHIER

  'image_cash_games_buyIn_icon': getSource(require('../../screens/cashier-main/assets/cash-games-buy-in-icon.webp')),
  'image_chip': getSource(require('../../screens/cashier-main/assets/chip.webp')),
  'image_info': getSource(require('../../screens/cashier-main/assets/info.webp')),
  'releasable_deposit': getSource(require('../../screens/cashier-main/assets/deposit.webp')),
  'releasable_bonus': getSource(require('../../screens/cashier-main/assets/releasable-bonus-title.webp')),
  'image_transactions': getSource(require('../../screens/cashier-main/assets/other-sections/my-transactions.webp')),
  'image_transactions_dark': getSource(require('../../screens/cashier-main/assets/other-sections/my-transactions-dark.webp')),
  'image_bonus': getSource(require('../../screens/cashier-main/assets/other-sections/bonus-enquiry.webp')),
  'image_bonus_dark': getSource(require('../../screens/cashier-main/assets/other-sections/bonus-enquiry-dark.webp')),
  'image_lock': getSource(require('../../screens/cashier-main/assets/other-sections/responsible-gaming.webp')),
  'image_lock_dark': getSource(require('../../screens/cashier-main/assets/other-sections/responsible-gaming-dark.webp')),
  'image_offers': getSource(require('../../screens/cashier-main/assets/other-sections/offers.webp')),
  'image_offers_dark': getSource(require('../../screens/cashier-main/assets/other-sections/offers-dark.webp')),
  'image_coins_summary': getSource(require('../../screens/cashier-main/assets/other-sections/coin-enquiry.webp')),
  'image_coins_summary_dark': getSource(require('../../screens/cashier-main/assets/other-sections/coin-enquiry-dark.webp')),
  'image_account_security': getSource(require('../../screens/cashier-main/assets/other-sections/account-security.webp')),
  'image_account_security_dark': getSource(require('../../screens/cashier-main/assets/other-sections/account-security-dark.webp')),
  'image_cashier_footer': getSource(require('../../screens/cashier-main/assets/cashier-footer.webp')),
  'image_tds_certificate': getSource(require('../../screens/cashier-main/assets/other-sections/tds-certificate.webp')),
  'image_tds_certificate_dark': getSource(require('../../screens/cashier-main/assets/other-sections/tds-certificate-dark.webp')),
  'image_redeem_gift_card': getSource(require('../../screens/cashier-main/assets/other-sections/redeem.webp')),
  'image_redeem_gift_card_dark': getSource(require('../../screens/cashier-main/assets/other-sections/redeem-dark.webp')),
  'post_signup_bonus_icon': getSource(require('../../screens/cashier-main/assets/other-sections/referral.webp')),
  'post_signup_bonus_icon_dark': getSource(require('../../screens/cashier-main/assets/other-sections/referral-dark.webp')),
  'image_empty_circle': getSource(require('../../screens/nps-home-screen/assets/empty-circle.webp')),
  'image_cashier_faq': getSource(require('../../screens/cashier-main/assets/other-sections/faq.webp')),
  'image_cashier_faq_dark': getSource(require('../../screens/cashier-main/assets/other-sections/faq-dark.webp')),
  'image_cashier_wallet': getSource(require('../../screens/cashier-main/assets/cashier-wallet.webp')),
  'image_deposit_arrow': getSource(require('../../screens/cashier-main/assets/deposit-arrow.webp')),
  'image_withdraw_arrow': getSource(require('../../screens/cashier-main/assets/withdraw-arrow.webp')),
  'image_rewards_gift': getSource(require('../../screens/cashier-main/assets/rewards-gift.webp')),
  'image_unused_balance': getSource(require('../../screens/cashier-main/assets/unused-balance.webp')),
  'image_rewards_balance': getSource(require('../../screens/cashier-main/assets/rewards-balance.webp')),
  'image_practice_chips': getSource(require('../../screens/cashier-main/assets/practice-chips.webp')),
  'image_locked_balance': getSource(require('../../screens/cashier-main/assets/locked-balance.webp')),
  'image_releasable_balance': getSource(require('../../screens/cashier-main/assets/releasable-bonus.webp')),
  'image_withdrawable_balance': getSource(require('../../screens/cashier-main/assets/withdrawable-balance.webp')),
  'image_unused_balance_dark': getSource(require('../../screens/cashier-main/assets/unused-balance-dark.webp')),
  'image_rewards_balance_dark': getSource(require('../../screens/cashier-main/assets/rewards-balance-dark.webp')),
  'image_practice_chips_dark': getSource(require('../../screens/cashier-main/assets/practice-chips-dark.webp')),
  'image_locked_balance_dark': getSource(require('../../screens/cashier-main/assets/locked-balance-dark.webp')),
  'image_withdrawable_balance_dark': getSource(require('../../screens/cashier-main/assets/withdrawable-balance-dark.webp')),
  'image_releasable_balance_dark': getSource(require('../../screens/cashier-main/assets/releasable-bonus-dark.webp')),
  'tick_green': getSource(require('../../screens/cashier-main/assets/tick-green.webp')),
  'divider': getSource(require('../../screens/cashier-main/assets/divider.webp')),

  'gst_free_backdrop': getSource(require('../../screens/cashier-add-cash-method/components/gst-free-popup/assets/back-drop.webp')),
  'gst_free_light_top_backdrop': getSource(
    require('../../screens/cashier-add-cash-method/components/gst-free-popup/assets/light-top-drop.webp'),
  ),
  'gst_free_dark_top_backdrop': getSource(
    require('../../screens/cashier-add-cash-method/components/gst-free-popup/assets/dark-top-drop.webp'),
  ),
  'gst_free_bottom_backdrop': getSource(require('../../screens/cashier-add-cash-method/components/gst-free-popup/assets/bottom-drop.webp')),
  'heart_selected': getSource(require('../../components/total-amount-bottom-sheet-gst/assets/heart-selected.webp')),
  'heart_empty': getSource(require('../../components/total-amount-bottom-sheet-gst/assets/heart.webp')),
  'heart_empty_dark': getSource(require('../../components/total-amount-bottom-sheet-gst/assets/heart-empty-dark.webp')),

  // poker shuffled

  'nps_bronze': getSource(require('../../components/poker-shuffled-modal/assets/nps-medals/nps-bronze.webp')),
  'nps_gold': getSource(require('../../components/poker-shuffled-modal/assets/nps-medals/nps-gold.webp')),
  'nps_silver': getSource(require('../../components/poker-shuffled-modal/assets/nps-medals/nps-silver.webp')),

  'rotating_all_suits': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-all-suits.webp')),
  'rotating_hearts': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-hearts.webp')),
  'rotating_clubs': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-clubs.webp')),
  'rotating_diamond': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-diamond.webp')),
  'rotating_diamond_blue': getSource(
    require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-diamond-blue.webp'),
  ),
  'rotating_heart_blue': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-heart-blue.webp')),
  'rotating_club_blue': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-club-blue.webp')),
  'rotating_spade_blue': getSource(require('../../components/poker-shuffled-modal/assets/rotating-backgrounds/rotating-spade-blue.webp')),

  'card_and_chips': getSource(require('../../components/poker-shuffled-modal/assets/others/card-and-chips.webp')),
  'victory_badge': getSource(require('../../components/poker-shuffled-modal/assets/others/victory-badge.webp')),
  'shield': getSource(require('../../components/poker-shuffled-modal/assets/others/shield.webp')),
  'lottery_bag': getSource(require('../../components/poker-shuffled-modal/assets/others/lottery-bag.webp')),
  'biggest_tournament': getSource(require('../../components/poker-shuffled-modal/assets/others/biggest-tournament.webp')),
  'biggest_pot': getSource(require('../../components/poker-shuffled-modal/assets/others/biggest-pot.webp')),
  'marker_icon': getSource(require('../../components/poker-shuffled-modal/assets/others/marker-icon.webp')),
  'nps_user_default': getSource(require('../../components/poker-shuffled-modal/assets/others/nps-user-default.webp')),
  'user_default': getSource(require('../../components/poker-shuffled-modal/assets/others/user-default.webp')),
  'share_button': getSource(require('../../components/poker-shuffled-modal/assets/others/share-button.webp')),
  'share_button_public': getSource(require('../../components/poker-shuffled-modal/assets/others/share-button-public.webp')),
  'pokerbaazi_text_logo': getSource(require('../../components/poker-shuffled-modal/assets/others/pokerbaazi-text-logo.webp')),

  'player_slayer_badge': getSource(require('../../components/poker-shuffled-modal/assets/badges/player-slayer-badge.webp')),
  'dominator_badge': getSource(require('../../components/poker-shuffled-modal/assets/badges/dominator-badge.webp')),
  'tournament_won_badge': getSource(require('../../components/poker-shuffled-modal/assets/badges/tournament-won-badge.webp')),
  'grinder_badge': getSource(require('../../components/poker-shuffled-modal/assets/badges/grinder-badge.webp')),
  'threat_badge': getSource(require('../../components/poker-shuffled-modal/assets/badges/threat-badge.webp')),

  'podium_blue': getSource(require('../../components/poker-shuffled-modal/assets/podium/podium-blue.webp')),
  'podium_orange': getSource(require('../../components/poker-shuffled-modal/assets/podium/podium-orange.webp')),
  'podium_chalk': getSource(require('../../components/poker-shuffled-modal/assets/podium/podium-chalk.webp')),

  // corner images
  'club_chips_thread_bottom': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/club-chips-thread-bottom.webp'),
  ),
  'club_chips_thread_top': getSource(require('../../components/poker-shuffled-modal/assets/corner-images/club-chips-thread-top.webp')),
  'diamond_chips_thread_top': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/diamond-chips-thread-top.webp'),
  ),
  'diamond_chips_thread_bottom': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/diamond-chips-thread-bottom.webp'),
  ),
  'heart_chips_thread_bottom': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/heart-chips-thread-bottom.webp'),
  ),
  'heart_chips_thread_top': getSource(require('../../components/poker-shuffled-modal/assets/corner-images/heart-chips-thread-top.webp')),
  'triangle_bottom_right_corner_image': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/triangle-bottom-right-corner-images.webp'),
  ),
  'triangle_top_left_corner_image': getSource(
    require('../../components/poker-shuffled-modal/assets/corner-images/triangle-top-left-corner-images.webp'),
  ),
  'welcome_top_left': getSource(require('../../components/poker-shuffled-modal/assets/corner-images/welcome-top-left.webp')),
  'welcome_bottom_right': getSource(require('../../components/poker-shuffled-modal/assets/corner-images/welcome-bottom-right.webp')),

  // background patterns
  'private_badge_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/badges/1.webp'),
  ),
  'private_extra_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/extra-frame/2.webp'),
  ),
  'private_friend_background_pattern_1': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/friend-frame/1.webp'),
  ),
  'private_friend_background_pattern_2': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/friend-frame/2.webp'),
  ),
  'private_friend_background_pattern_3': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/friend-frame/3.webp'),
  ),
  'private_friend_background_pattern_4': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/friend-frame/4.webp'),
  ),
  'private_recap_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/recap-frame/1.webp'),
  ),
  'private_self_background_pattern_1': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/self-frame/1.webp'),
  ),
  'private_self_background_pattern_2': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/self-frame/2.webp'),
  ),
  'private_self_background_pattern_3': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/self-frame/3.webp'),
  ),
  'private_self_background_pattern_4': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/self-frame/4.webp'),
  ),
  'private_self_background_pattern_5': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/self-frame/5.webp'),
  ),
  'private_tournament_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/private/tournament-frame/1.webp'),
  ),

  'public_emoji_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/emoji/1.webp'),
  ),
  'public_end_frame_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/end-frame/1.webp'),
  ),
  'public_goat_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/goat-winner/1.webp'),
  ),
  'public_goat_background_chips_1': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/goat-winner/chip-1.webp'),
  ),
  'public_goat_background_chips_2': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/goat-winner/chip-2.webp'),
  ),
  'public_goat_background_chips_3': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/goat-winner/chip-3.webp'),
  ),
  'public_lakhpatis_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/lakhpatis/1.webp'),
  ),
  'public_leaderboard_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/leaderboard-prizes/1.webp'),
  ),
  'public_money_distributed_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/money-distributed/1.webp'),
  ),
  'public_royal_flush_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/royal-flush/1.webp'),
  ),
  'public_throwable_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/throwable/1.webp'),
  ),
  'public_top_state_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/top-state/1.webp'),
  ),
  'public_withdrawals_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/single-sliding-background-pattern/public/withdrawls/1.webp'),
  ),
  //

  'club_ceil_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/double-sliding-background-pattern/club-ceil-background-pattern.webp'),
  ),
  'diamond_ceil_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/double-sliding-background-pattern/diamond-ceil-background-pattern.webp'),
  ),
  'spades_ceil_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/double-sliding-background-pattern/spades-ceil-background-pattern.webp'),
  ),
  'heart_ceil_background_pattern': getSource(
    require('../../components/poker-shuffled-modal/assets/double-sliding-background-pattern/heart-ceil-background-pattern.webp'),
  ),

  //
  'title_pattern_purple': getSource(
    require('../../components/poker-shuffled-modal/assets/title-background-pattern/title-pattern-purple.webp'),
  ),
  'title_pattern_chalk': getSource(
    require('../../components/poker-shuffled-modal/assets/title-background-pattern/title-pattern-grey.webp'),
  ),
  'title_pattern_orange': getSource(
    require('../../components/poker-shuffled-modal/assets/title-background-pattern/title-pattern-orange.webp'),
  ),
  'title_pattern_blue': getSource(require('../../components/poker-shuffled-modal/assets/title-background-pattern/title-pattern-blue.webp')),

  'heart_horizontal_orange': getSource(require('../../components/poker-shuffled-modal/assets/suits/heart-horizontal-orange.webp')),
  'club_horizontal_orange': getSource(require('../../components/poker-shuffled-modal/assets/suits/club-horizontal-orange.webp')),
  'club_horizontal_chalk': getSource(require('../../components/poker-shuffled-modal/assets/suits/club-horizontal-chalk.webp')),
  'diamond_horizontal_orange': getSource(require('../../components/poker-shuffled-modal/assets/suits/diamond-horizontal-orange.webp')),
  'spade_horizontal_orange': getSource(require('../../components/poker-shuffled-modal/assets/suits/spade-horizontal-orange.webp')),
  'suits_group': getSource(require('../../components/poker-shuffled-modal/assets/suits/suits-group.webp')),
  'club_and_heart': getSource(require('../../components/poker-shuffled-modal/assets/suits/club-and-heart.webp')),
  'diamond_and_spade': getSource(require('../../components/poker-shuffled-modal/assets/suits/diamond-and-spade.webp')),
  'club_and_heart_blue': getSource(require('../../components/poker-shuffled-modal/assets/suits/club-heart-blue.webp')),
  'diamond_and_spade_blue': getSource(require('../../components/poker-shuffled-modal/assets/suits/diamond-spade-blue.webp')),
  'welcome_heart_corner_suit': getSource(require('../../components/poker-shuffled-modal/assets/suits/welcome-heart.webp')),
  'welcome_club_corner_suit': getSource(require('../../components/poker-shuffled-modal/assets/suits/welcome-club.webp')),
  'welcome_diamond_corner_suit': getSource(require('../../components/poker-shuffled-modal/assets/suits/welcome-diamond.webp')),
  'welcome_spade_corner_suit': getSource(require('../../components/poker-shuffled-modal/assets/suits/welcome-spade.webp')),

  'chip_club': getSource(require('../../components/poker-shuffled-modal/assets/chips/club-chip.png')),
  'chip_diamond': getSource(require('../../components/poker-shuffled-modal/assets/chips/diamond-chip.png')),
  'chip_spade': getSource(require('../../components/poker-shuffled-modal/assets/chips/spade-chip.png')),
  'chip_heart': getSource(require('../../components/poker-shuffled-modal/assets/chips/heart-chip.png')),
  'chip_vip': getSource(require('../../components/poker-shuffled-modal/assets/chips/vip-chip.png')),

  // Bad Beat Counter Icons
  'image_bad_beat_hand_info_header_left': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/header_left.webp'),
  ),
  'image_bad_beat_hand_info_header_right': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/header_right.webp'),
  ),
  'image_bad_beat_hand_info_header_vs': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/vs.webp'),
  ),
  'image_bad_beat_allin-flop': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-flop.webp'),
  ),
  'image_bad_beat_allin_pre_flop': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-pre-flop.webp'),
  ),
  'image_bad_beat_allin_turn': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/allin-turn.webp'),
  ),
  'image_bad_beat_coin': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/coin.webp')),
  'image_bad_beat_cup': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/cup.webp')),
  'image_bad_beat_hand_info_footer_bg': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/footer-bg.webp'),
  ),
  'image_bad_beat_arrow_green': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/arrow_green.webp'),
  ),
  'image_bad_beat_arrow_red': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/arrow_red.webp')),
  'image_bad_beat_bg_win_loss': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/ic_won_or_lost_bg.webp'),
  ),

  // BBC game type icons
  'image_bad_beat_aof': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/aof.webp')),
  'image_bad_beat_cash_blue': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/cash-blue.webp')),
  'image_bad_beat_cash': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/cash.webp')),
  'image_bad_beat_freeroll': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/freeroll.webp')),
  'image_bad_beat_fast': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/fast.webp')),
  'image_bad_beat_practice': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/practice.webp')),
  'image_bad_beat_sng': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/sng.webp')),
  'image_bad_beat_tournament': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/tournament.webp'),
  ),

  // BBC rank images
  'image_bad_beat_high_card': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/high-card.webp')),
  'image_bad_beat_pair': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/pair.webp')),
  'image_bad_beat_two_pair': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/two-pair.webp')),
  'image_bad_beat_3_kind': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/3-ofa-kind.webp')),
  'image_bad_beat_straight': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/straight.webp')),
  'image_bad_beat_flush': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/flush.webp')),
  'image_bad_beat_full_house': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/full-house.webp'),
  ),
  'image_bad_beat_4_kind': getSource(require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/4-ofa-kind.webp')),
  'image_bad_beat_straight_flush': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/straight-flush.webp'),
  ),
  'image_bad_beat_royal_flush': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-info-card/assets/royal-flush.webp'),
  ),

  // BBC hand info header
  'image_bad_beat_given_unsel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/given_unsel.webp'),
  ),
  'image_bad_beat_received_unsel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/received_unsel.webp'),
  ),
  'image_bad_beat_given_sel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/given_sel.webp'),
  ),
  'image_bad_beat_received_sel': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-hand-list-header/assets/received_sel.webp'),
  ),

  'image_video_play_button': getSource(
    require('../../screens/bad-beat-counter/components/bad-beat-common-modal/assets/video-play-button.webp'),
  ),
  'image_background_pattern': getSource(require('../../screens/bad-beat-counter/components/showdown-hands/assets/bg-pattern.webp')),
  'image_total_hands_circle': getSource(require('../../screens/bad-beat-counter/components/showdown-hands/assets/total-hands.webp')),
  'image_run_meter_icon': getSource(require('../../screens/bad-beat-counter/components/run-meter/assets/run-meter-icon.webp')),
  'image_run_meter_text_bg': getSource(require('../../screens/bad-beat-counter/components/run-meter/assets/run-meter-text-bg.webp')),
  'image_my_bad_beats_bg': getSource(require('../../screens/bad-beat-counter/components/my-bad-beats/assets/my-bad-beats-bg.webp')),

  'image_given_number_0': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_0.webp'),
  ),
  'image_given_number_1': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_1.webp'),
  ),
  'image_given_number_2': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_2.webp'),
  ),
  'image_given_number_3': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_3.webp'),
  ),
  'image_given_number_4': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_4.webp'),
  ),
  'image_given_number_5': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_5.webp'),
  ),
  'image_given_number_6': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_6.webp'),
  ),
  'image_given_number_7': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_7.webp'),
  ),
  'image_given_number_8': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_8.webp'),
  ),
  'image_given_number_9': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/given_number_9.webp'),
  ),

  'image_recieved_number_0': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_0.webp'),
  ),
  'image_recieved_number_1': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_1.webp'),
  ),
  'image_recieved_number_2': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_2.webp'),
  ),
  'image_recieved_number_3': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_3.webp'),
  ),
  'image_recieved_number_4': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_4.webp'),
  ),
  'image_recieved_number_5': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_5.webp'),
  ),
  'image_recieved_number_6': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_6.webp'),
  ),
  'image_recieved_number_7': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_7.webp'),
  ),
  'image_recieved_number_8': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_8.webp'),
  ),
  'image_recieved_number_9': getSource(
    require('../../screens/bad-beat-counter/components/animated-numbers-with-images/assets/recieved_number_9.webp'),
  ),
  'image_bad_beat_blur_bg': getSource(require('../../screens/bad-beat-counter/components/my-bad-beats/assets/my-bad-beats-blur-bg.webp')),
  'image_no_bad_beat_given': getSource(require('../../screens/bad-beat-counter/assets/no-bad-beat-given.webp')),
  'image_no_bad_beat_received': getSource(require('../../screens/bad-beat-counter/assets/no-bad-beat-received.webp')),
}
