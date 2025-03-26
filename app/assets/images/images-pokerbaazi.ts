import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@components'
import { config } from '@config'

const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets`

export const AllImages = [
  'image_cash_games_buyIn_icon',
  'image_chip',
  'image_info',
  'releasable_deposit',
  'releasable_bonus',
  'image_tds_applicable',
  'image_transactions',
  'image_bonus',
  'image_lock',
  'image_offers',
  'image_coins_summary',
  'image_account_security',
  'image_cashier_footer',
  'image_tds_certificate',
  'image_redeem_gift_card',
  'post_signup_bonus_icon',
  'image_cashier_faq',
  'image_cashier_wallet',
  'image_deposit_arrow',
  'image_withdraw_arrow',
  'image_rewards_gift',
  'image_unused_balance',
  'image_rewards_balance',
  'image_practice_chips',
  'image_locked_balance',
  'image_releasable_balance',
  'image_withdrawable_balance',
  'image_unused_balance_dark',
  'image_rewards_balance_dark',
  'image_practice_chips_dark',
  'image_locked_balance_dark',
  'image_withdrawable_balance_dark',
  'image_releasable_balance_dark',
  'tick_green',
  'image_divider',
  'filter_icon',
  'image_password',
  'image_biometric',
  'claimed_bg_confetti',
  'released_bonus',
  'image_bonus_blinds',
  'bonus_claimed_icon',
  'bonus_claimed_text',
  'bonus_ledger_header_icon',
  'casino_chip',
  'image_bonus_money',
  'image_bonus_released',
  'image_gift_card',
  // BBC RunMeter Images
  'bbc_very_cold',
  'bbc_cold',
  'bbc_neutral',
  'bbc_hot',
  'bbc_very_hot',
  'bbc_given_bg',
  'bbc_received_bg',
  'bbc_circular_bg',
  'bbc_showdown_bg',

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
  'stats_graph_filled_green',
  'top_score_yellow',
  'history_yellow',
  'play_white_outline',
  'info_white_outline',
  'gift_white_outline',
  'hand_history_white_outline',
  'cancel_blue_solid',
  'verified_green',
  'lb_rank_1',
  'lb_rank_2',
  'lb_rank_3',

  // tournament-details
  'time_container_tag_blue',
  'time_container_tag_red',
  'time_container_tag_orange',
  'time_container_tag_green',
  'blind_level_icon',
  'blinds_up_icon',

  // Splash the pot
  'splash_icon',
  'splashed_icon',
  'splash_stats_icon',
  'splash_pot_icon',
  'splash_pool_icon',
  'splash_pot',
  'mega_splash_pot',
  'splash_winner_popup',

  'winner_info_win_type_bg',

  'personalized_targets',

  // Bomb Pot
  'bomb_pot_table_icon',
  'bomb_pot_icon',
  'bomb_pot_bomb',
  'bomb_pot_bomb_icon',
  'bomb_pot_fixed',
  'bomb_pot_random',
  'bomb_pot_bb',
  'bomb_pot_text',
  'bomb_pot_0',
  'bomb_pot_1',
  'bomb_pot_2',
  'bomb_pot_3',
  'bomb_pot_4',
  'bomb_pot_5',
  'bomb_pot_6',
  'bomb_pot_7',
  'bomb_pot_8',
  'bomb_pot_9',

  // Interactive-RIT
  'rit_interactive',
  'rit',
  'rit_plus_one',
  'image_run_it_once',
  'image_run_it_twice',
  'image_run_it_thrice',
  'image_rit_action_background',
  'image_rit_accept',
  'image_rit_reject',
  'image_rit_badge',
  'image_rit_plus_one_badge',
  'image_rit_message_time_background',

  // Table list common icons
  'icon_interactive_rit_disabled',
  'icon_turbo',
  'icon_turbo_disabled',
  'icon_bomb_pot',
  'icon_bomb_pot_random',
  'icon_bomb_pot_disabled',
  'icon_anonymous',
  'icon_anonymous_disabled',

  // Poker Table
  'table_switch_active',
  'table_switch_active_ofc',
  'table_switch_normal',
  'table_switch_normal_ofc',
  'table_switch_normal_splash',
  'table_switch_active_splash',
  'outs_drawing_dead_icon',
  'rabbit_icon_white_big',
  'modal_error_override_topup',
  'modal_error_add_cash',
  'modal_error_try_again',
  'modal_error_already_seated',
  'blinds_up_container',
  'chips_offload_icon',
  'deal_flag',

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
  'image_leaderboard_star',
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

  // Legacy User Mobile Mandate
  'login_infographic_bg',
  'login_infographic_left',
  'login_infographic_right',
  'mobile_otp_infographic',

  // Game Career
  'game_career_winners_banner',
  'game_career_banner',
  'skill_card_header_bg_dark',
  'skill_card_header_self_bg_dark',
  'you_tag_blue',
  'skill_card_versus_icon_light',
  'skill_card_versus_icon_dark',
  'skill_score_self_score_bg',
  'skill_score_leaderboard_header_bg',
  'skill_card_ahead_crown',
  'skill_card_rank_red_bg',
  'skill_card_rank_blue_bg',

  'pineapple',
  'ofp_reward_block',
  'arrow_send',
  'deposit_code_background',
  'deposit_timer_background',
  'instant_withdraw_background',
  'reverted_image',
  'rupee_coin_icon',
  'image_games_chip',
  'image_games_tournament_entry',

  // cashier
  'tourney_item_background',
  'tourney_item_background_dark',
  'image_pay_amazon',
  'image_axis',
  'image_pay_bhim',
  'image_delete_icon',
  'image_pay_federal',
  'image_pay_generic_upi',
  'image_pay_generic_wallet',
  'image_gpay',
  'image_icici',
  'image_indian',
  'image_indusind',
  'image_kotak',
  'image_mobikwik',
  'image_pay_airtel',
  'image_pay_cred',
  'image_pay_freecharge',
  'image_pay_gpay',
  'image_pay_imobile',
  'image_pay_jio',
  'image_pay_ola',
  'image_pay_paytm',
  'image_pay_payzapp',
  'image_phonepe',
  'image_pay_yespay',
  'image_paytm',
  'image_pay_phonepe',
  'image_sbi',
  'image_pay_whatsapp',
  'image_yes',
  'gst_free_backdrop',
  'gst_free_light_top_backdrop',
  'gst_free_dark_top_backdrop',
  'gst_free_bottom_backdrop',
  'image_generic_bank',
  'image_generic_bank_dark',
  'heart_empty_dark',
  'heart_selected',
  'heart_empty',
  'image_first_rank',
  'image_second_rank',
  'image_third_rank',
  'instant_withdraw_rounded_background',
  'pineapple_blue',

  'image_kyc_shield',
  'image_kyc_flash',
  'image_kyc_shield_img',
  'image_kyc_digilocker_img',
  'image_kyc_digilocker_bg',
  'image_kyc_info',
  'image_kyc_circle_tick',
  'image_kyc_edit_filled',
  'image_kyc_loading_left',
  'image_kyc_loading_right',
  'image_kyc_selfie_1',
  'image_kyc_selfie_2',
  'image_kyc_selfie_3',
  'image_kyc_arrow_down',
  'image_kyc_aadhaar_header',
  'image_kyc_bank_icon',
  'image_kyc_pan_head',
  'image_kyc_passport_head',
  'image_kyc_voter_card_head',
  'image_kyc_unable_to_fetch',
  'image_kyc_dl_icon',
  'image_kyc_voter_icon',
  'image_kyc_passport_icon',
  'image_kyc_failed_icon',
  'image_kyc_new_pending_icon',
  'image_kyc_banned_state_icon',
  'image_kyc_upload_icon',
  'image_kyc_download_icon',
  'image_kyc_info_icon',
  'image_kyc_support_icon',
  'image_kyc_checked_icon',
  'image_kyc_unchecked_icon',
  'image_kyc_gallery_icon',
  'image_kyc_files_icon',
  'image_kyc_documents_icon',
  'image_bonus_kyc',
  'image_bonus_cash',
  'image_first_rank',
  'image_second_rank',
  'image_third_rank',
  'instant_withdraw_rounded_background',
  'pineapple_blue',

  //RAF
  'image_raf_info_banner',
  'reverted_image',

  'image_first_rank',
  'image_second_rank',
  'image_third_rank',
  'instant_withdraw_rounded_background',
  'pineapple_blue',

  //   Leaderboard
  'leaderboard_round',
  'hexagon_black',
  'leaderboard_winner_round',
  'leaderboard_background_1',
  'leaderboard_background_2',
  'leaderboard_background_3',
  'leaderboard_background_4',
  'ring_rank_1',
  'ring_rank_2',
  'ring_rank_3',
  'ring_rank_4',
  'text_congratulations',
  'avatar_ring_rank_1',

  'rupee_coin_round_gradient',
  'notes_three',
  'left_quotes',
  'cross_white_grey',
  'coins_two_background',
  'coins_two_without_background',
  'trophy_star_background',
  'podium_star',
  'share_filled_white',
  'download_filled_white',

  'rg_edit_icon',
  'rg_info_icon',
  'rg_shield_icon',
  'rg_thumb_icon',
  'image_double_arrow',
  'image_thumb_slider_gameplay',

  //icons
  'money_bag_green_icon_24px',
  'money_coins_green_yellow_icon_24px',
  'table_green_icon_24px',
  'trophy_yellow_icon_24px',
  'rit_icon',
  'edit_pen_icon',
  'range_slider_thumb',
  'range_slider_thumb_disabled',
  'first_rank_icon_yellow_fill',
  'flash_thunderbolt_icon_yellow_fill',
  'hand_rankings_chart',

  // Table Specifications Icons
  'game_feature_icon_straddle',
  'game_feature_icon_splash',
  'game_feature_icon_rit',
  'game_feature_icon_offload',
  'game_feature_icon_anti_banking',
  'game_feature_icon_bomb_pot',
  'game_feature_icon_bomb_pot_random',
  'game_feature_icon_anonymous',

  // avatars
  'avatar_ring',
  'image_first_rank',
  'image_second_rank',
  'image_third_rank',
  'instant_withdraw_rounded_background',
  'pineapple_blue',

  'declaration_icon',
  'edit_hand_icon',
  'limit_change_arrow',
  'check_box',
  'check_box_selected',
  'deposit_limit_info_icon',
  'resp_gaming_logo',
  'deposit_limit_logo',
  'cash_limit_logo',
  'poker_break_logo',
  'poker_table',
  'support_bg',
  'learn_bg',
  'gradient',
  'baazi_care_gradient',
  'image_lock_icon',
  'image_rg_right_tick_icon',
  'clock',
  'analyse_game',
  'baazi_care_expert',
  'baazi_care_guidance',
  'baazi_care_learn',
  'baazi_care_logo',
  'bank_roll',
  'be_responsible',
  'select_game',
  'poker_break_info_icon',
  'warning',

  'image_birthday_cake',
  'image_balloons',
  'image_party_cap',
  'image_eclipse',

  'image_reanimated_thumb_slider',

  // tournament card icons
  'tournament_icon_all',
  'tournament_icon_default',
  'tournament_icon_satellite',
  'tournament_icon_bounty',
  'tournament_icon_multi_day',
  'tournament_icon_timer',
  'warning-white-border',
  'tournament_money',
  'tournament_ticket',
  'poy_leaderboard_header_bg',
  'poy_leaderboard_start_in_badge',
  'poy_leaderboard_start_in',
  'poy_leaderboard_clock',
  'poy_leaderboard_video_thumb',
  'poy_leaderboard_skill_score_1',
  'poy_leaderboard_skill_score_2',
  'poy_leaderboard_skill_score_3',
  'poy_leaderboard_skill_score_4',
  'poy_leaderboard_skill_score_5',
  'poy_leaderboard_skill_score_6',
  'poy_leaderboard_skill_score_7',
  'poy_leaderboard_instagram',
  'poy_leaderboard_instagram_bg',
  'poy_leaderboard_term_icon',
  'poy_leaderboard_down_icon',
  'poy_leaderboard_graph',
  'poy_leaderboard_info_bg',
  'poy_leaderboard_info_home_bg',
  'poy_leaderboard_money_icon',
  'poy_leaderboard_ring_1',
  'poy_leaderboard_second',
  'poy_leaderboard_second_card',
  'poy_leaderboard_third_icon',
  'poy_leaderboard_third_card',
  'poy_leaderboard_other_card',
  'poy_leaderboard_up_icon',
  'poy_leaderboard_no_change_icon',
  'poy_leaderboard_first_prize_info',
  'image_hint',
  'image_rank',
  'image_points',
  'image_sparkle',
  'image_rank_no_change_bg',
  'image_rank_orange_bg',
  'image_rank_no_change',
  'image_rank_down',
  'image_rank_down_bg',
  'image_rank_red_bg',
  'image_rank_up',
  'image_rank_up_bg',
  'image_rank_green_bg',
  'image_poy_home_tile_bg',
  'image_header_gradient_bg',
  'image_coin_star',
  'image_first_card_bg',
  'image_second_card_bg',
  'image_third_card_bg',
  'image_first_rank_icon',
  'image_second_rank_icon',
  'image_third_rank_icon',
  'image_message_bg',
  'image_more_card',
  'image_rank_bg',
  'image_silver_ring',
  'image_separator',
  'image_rank_drawer_bg',
  'poy_leaderboard_points_lock',
  'poy_leaderboard_message_bg',
  'poy_leaderboard_forward',
  'poy_leaderboard_star',
  'poy_leaderboard_poy_title',
  'poy_leaderboard_poy_point_bg',
  'poy_leaderboard_vertical_line',
  'image_more_card_icon',
  'poy_leaderboard_points_unlock',
  'poy_leaderboard_card_line',
  'poy_leaderboard_career_tile',
  'image_poy_money',
  'poy-image',
  // ReKyc
  'image_orange_warning',
  'image_red_warning',
  'image_red_clock',

  // NPS
  'image_nps_rank_bg',
  'image_nps_terms_conditions',
  // nps daily winner
  'nps_daily_winner_background',
  'nps_logo',
  'winners_gradient_text',
  'nps_gold_medal',
  'nps_silver_medal',
  'nps_bronze_medal',
  'nps_deal',
  'gold_ring',
  'silver_ring',
  'bronze_ring',
  'gold_label',
  'silver_label',
  'bronze_label',
  'nps_players',
  'nps_starting_stack',
  'nps_points_calculation_bg',
  'nps_offline_header_bg',
  'nps_elimination_point',
  'nps_winners_rewards',
  'nps_badge_1',
  'nps_badge_2',
  'nps_badge_3',
  'nps_badge_arrow_left',
  'nps_badge_arrow_right',
  'nps_badge_star',
  'nps_start_clock',
  'nps_blinds_up',
  'nps_event_complete',
  'nps_starting_stack_card',
  'nps_blinds_up_card',
  'nps_card_more_less',
  'nps_chill_bg',
  'nps_you_state_hero_header_bg',
  'nps_yours_state_hero_header_bg',
  'nps_state_hero_bg',
  'nps_state_hero_sharing_bg',
  'nps_state_hero_ticket',
  'nps_top_12_players_bg',
  'nps_user_crown',
  'nps_user_medal_bg',
  'nps_user_score',
  'nps_user_money',
  'nps_fire',
  'nps_status',
  'nps_contenders_bg',
  'nps_players_ranking_crown',
  'nps_contenders_rank_bg',

  //Personalised Target
  'image_hand_coin_icon',
  'image_cash_money_rupees',
  'image_pt_arrow_icon',
  'image_tickets_icon',
  'image_cash_money_icon',
  'image_fire_icon',
  'image_clock_icon',
  'image_hands_icon',
  'image_blinds_icon',
  'image_trophy_icon',
  'image_coin_circle',
  'image_hands_circle',
  'image_pb_coin',
  'image_hand_card_sm',
  'image_treasure_chest',
  'image_mega_reward_bg',
  'image_mega_reward_icon',
  'image_question_mark_circle',
  'image_pt_bottom_modal_bg',
  'image_target_illustration',
  'image_pt_home_screen_tile_bg',
  'image_pt_target_icon_bg',
  'image_circle_bg',
  'image_congrats_bg',
  'image_transaction_icon',
  'image_target_details_bar_bg',
  'image_target_details_bar_half_bg',
  'image_pt_home_page_title_bg',
  'image_ticket_inactive_icon',
  'image_cash_money_inactive_icon',
  'image_profile_drawer_bg',
  'image_mega_reward_gradient_text',
  'image_checkered_flag',
  'image_pt_faq_icon',
  'image_nps_bottom_icon_dark',
  'image_nps_bottom_icon_light',
  'image_nps_video_thumbnail',
  'image_nps_npc_background',
  'image_nps_npc_usercard',
  'image_nps_npc_gold',
  'image_nps_npc_silver',
  'image_nps_npc_bronze',
  'image_nps_featured_medal',
  'image_nps_more-section-arrow',
  'image_nps_more-section-instagram',
  'image_nps_video_thumbnail',

  // Digital Cabinet
  'trophy_star',
  'trophy_frame',
  'trophy_won_bg',
  'trophy_calendar',
  'trophy_back_side',
  'trophy_rectangle',
  'trophy_front_side',
  'trophy_bottom_sheet',
  'tourney_details_trophy_base_icon',
  // trophy main
  'trophy_background_image_new',
  'trophy_cabinet_light',
  'trophy_center_tray',
  'trophy_empty_cabinet_shelf',
  'trophy_empty_uncatagorized_list',
  'trophy_left_tray',
  'trophy_my_cabinet_header',
  'trophy_other_cabinet_header',
  'trophy_right_tray',
  'trophy_stage_lights_off',
  'trophy_stage_lights_on',
  'trophy_wooden_header',
  'trophy_header_name',
  'trophy_intro_video_thumbnail',
  'trophy_welcome_video_thumbnail',

  // trohpy events
  'golden_border',
  'golden_streak',
  'header_plate',
  'trophy_events_bg',
  'trophy_events_header',
  'trophy_image_box',

  // trophy modal
  'trophy_cabinet_msite',
  'box_back_side',
  'box_front_side',
  'brown_border',
  'silver_border',
  'silver_star',
  'transparent_star',
  'trophy_modal_image',
  'trophy_share_background',
  'won',
  'wooden_bg',

  //trophy cta
  'explore_trophies_bg',
  'mini_cabinet_cta_empty',
  'mini_cabinet_cta_full',
  'trophy_cta',

  // NPS Career
  'image_nps_skill_card_header_bg_dark',
  'image_nps_skill_card_header_self_bg_dark',
  'image_nps_timer_rectangle',
  'image_during_bg_nps',
  'image_2025',
  'image_is_live_now_left_arrow',
  'image_is_live_now_right_arrow',
  'image_nps',
  'image_nps_medals',
  'image_nps_during_left_arrow',
  'image_nps_during_right_arrow',
  'image_nps_medal_gold',
  'image_nps_medal_silver',
  'image_nps_medal_bronze',
  'image_nps_not_played',
  'image_nps_tap_flip',
  'image_nps_video_thumbnail',
  'image_nps_lb_top_bg',
  'image_nps_lb_first_card',
  'image_nps_lb_second_card',
  'image_nps_lb_third_card',
  'image_nps_lb_other_card',
  'image_nps_lb_qualifier',
  'image_nps_start_in',
  'image_nps_ipm_free_ticket',
  'image_nps_line_star',
  'image_nps_medal_circle',
  'image_nps_my_state_rank',
  'image_nps_ticket_bg',
  'image_nps_user_grey_ring',
  'image_nps_post_champion_bg',
  'image_nps_post_three_medals',
  'image_nps_champion',
  'image_nps_fire_icon',
  // NPC
  'image_npc_gold_info',
  'image_npc_header_bg',
  'image_npc_arrow_down',
  'image_npc_list_plane_badge',
  'image_npc_no_data_bg',
  'image_npc_flight_icon',
  'image_npc_no_data',
  'image_npc_medal_bronze',
  'image_npc_medal_gold',
  'image_npc_medal_silver',
  'image_gold_medal',
  'image_silver_medal',
  'image_bronze_medal',
  'image_npc_medals',
  'image_npc_freeroll_bg',
  'image_npc_cash_golden',
  'image_npc_cash_silver',
  'image_npc_medals_golden',
  'image_npc_medals_silver',
  'image_npc_all_state_lb_header',
  'image_npc_golden_star',
  'image_npc_silver_star',
  'image_npc_medal_bg',
  'image_npc_header_silver',
  'image_npc_header_golden',
  'image_npc_ticket',
  'npc_share_image',
  'npc_player_golden_avatar',
  'npc_player_silver_avatar',
  'image_npc_glorification_bg',
  'image_npc_trophy_qualified',
  'image_npc_trophy_icon',
  'image_npc_trophy',
  'image_npc_congrats_glare',
  'image_npc_congrats_glow',
  'npc_ring',
  'npc_badge',
  'npc_trophy',

  //AIC
  'image_aic_invitation_bg',
  'image_aic_lines_bg',
  'image_aic_logo',
  'image_aic_circular_gradient',

  // Micro Interaction
  'micro_interaction_background_image',
  'micro_interaction_background_image_no_border',
  'micro_interaction_gender_image',
  'micro_interaction_header_image',
  'micro_interaction_coin_image',
  'micro_interaction_star_image',
  'micro_interaction_rank_up_image',
  'micro_interaction_rank_down_image',
  'micro_interaction_itm_image',
  'micro_interaction_itm_coin_image',

  // TDS Promotion
  'tds_promotion_icon',
  'tds_promotion_withdraw',
  'tds_promotion_wallet',
  'tds_promotion_timer',
  'tds_promotion_carnival_text',
  'tds_promotion_pop_up_bg',
  'tds_progress_bg',
  'tds_promotion_icon_glow',
  'tds_promotion_banner'

] as const
export type ImageType = (typeof AllImages)[number]

const getImageResource = (key: ImageType): { uri: string } | null  => {
  switch (key) {
    case 'bbc_very_cold': return getSource(require('./bbc/run-meter-very-cold.webp'))
    case 'bbc_cold': return getSource(require('./bbc/run-meter-cold.webp'))
    case 'bbc_neutral': return getSource(require('./bbc/run-meter-neutral.webp'))
    case 'bbc_hot': return getSource(require('./bbc/run-meter-hot.webp'))
    case 'bbc_very_hot': return getSource(require('./bbc/run-meter-very-hot.webp'))
    case 'bbc_given_bg': return getSource(require('./bbc/bbc-given-bg.webp'))
    case 'bbc_received_bg': return getSource(require('./bbc/bbc-received-bg.webp'))
    case 'bbc_circular_bg': return getSource(require('./bbc/bbc-circular-bg.webp'))
    case 'bbc_showdown_bg': return getSource(require('./bbc/bbc-showdown-bg.webp'))
    case 'down_triangle_filled': return getSource(require('./others/down-triangle-filled.webp'))
    case 'speedometer_needle': return getSource(require('./others/speedometer-needle.webp'))
    case 'shahid_cards_pb_logo': return getSource(require('./others/shahid-cards-pb-logo.webp'))
    case 'rabbit_icon_white_big': return getSource(require('./poker-table/rabbit-icon-white-big.webp'))
    case 'button_light_blue': return getSource(require('./others/button-light-blue.webp'))
    case 'suit_heart_red_filled': return getSource(require('./others/suit-heart-red-filled.webp'))
    case 'suit_diamond_blue_filled': return getSource(require('./others/suit-diamond-blue-filled.webp'))
    case 'suit_spade_black_filled': return getSource(require('./others/suit-spade-black-filled.webp'))
    case 'suit_club_green_filled': return getSource(require('./others/suit-club-green-filled.webp'))
    case 'fox_calm_greyscale': return getSource(require('./others/fox-calm-greyscale.webp'))
    case 'fox_crying_greyscale': return getSource(require('./others/fox-crying-greyscale.webp'))
    case 'shark_angry_greyscale': return getSource(require('./others/shark-angry-greyscale.webp'))
    case 'stats_graph_filled_green': return getSource(require('./others/stats-graph-green-filled.webp'))
    case 'top_score_yellow': return getSource(require('./others/top-score-yellow.webp'))
    case 'history_yellow': return getSource(require('./others/history-yellow.webp'))
    case 'lb_rank_1': return getSource(require('./others/lb-rank-1.webp'))
    case 'lb_rank_2': return getSource(require('./others/lb-rank-2.webp'))
    case 'lb_rank_3': return getSource(require('./others/lb-rank-3.webp'))
    case 'play_white_outline': return getSource(require('./others/play-white-outline.webp'))
    case 'info_white_outline': return getSource(require('./others/info-white-outline.webp'))
    case 'gift_white_outline': return getSource(require('./others/gift-white-outline.webp'))
    case 'hand_history_white_outline': return getSource(require('./others/hand-history-white-outline.webp'))
    case 'cancel_blue_solid': return getSource(require('./others/cancel-blue-solid.webp'))
    case 'verified_green': return getSource(require('./others/verified-green.webp'))
    case 'first_rank_icon_yellow_fill': return getSource(require('./others/first-rank-icon-yellow-fill.webp'))
    case 'flash_thunderbolt_icon_yellow_fill': return getSource(require('./others/flash-thunderbolt-icon-yellow-fill.webp'))

    // tournament-details
    case 'time_container_tag_orange': return getSource(require('./tournament-details/time-container-tag-orange.webp'))
    case 'time_container_tag_blue': return getSource(require('./tournament-details/time-container-tag-blue.webp'))
    case 'time_container_tag_red': return getSource(require('./tournament-details/time-container-tag-red.webp'))
    case 'time_container_tag_green': return getSource(require('./tournament-details/time-container-tag-green.webp'))
    case 'blind_level_icon': return getSource(require('./tournament-details/blind-level-icon.webp'))
    case 'blinds_up_icon': return getSource(require('./tournament-details/blinds-up-icon.webp'))

    // Poker Table
    case 'table_switch_active':return getSource(require('./poker-table/table-switch-active.webp'))
    case 'table_switch_active_ofc': return getSource(require('./poker-table/table-switch-active-ofc.webp'))
    case 'table_switch_normal': return getSource(require('./poker-table/table-switch-normal.webp'))
    case 'table_switch_normal_ofc':return getSource(require('./poker-table/table-switch-normal-ofc.webp'))
    case 'table_switch_normal_splash':return getSource(require('./poker-table/table-switch-splash.webp'))
    case 'table_switch_active_splash':return getSource(require('./poker-table/table-switch-active-splash.webp'))
    case 'game_feature_icon_straddle': return getSource(require('./poker-table/table-specifications/game-feature-icon-straddle.webp'))
    case 'game_feature_icon_offload': return getSource(require('./poker-table/table-specifications/game-feature-icon-offload.webp'))
    case 'game_feature_icon_anti_banking': return getSource(require('./poker-table/table-specifications/game-feature-icon-anti-banking.webp'))
    case 'game_feature_icon_splash': return getSource(require('./poker-table/table-specifications/game-feature-icon-splash.webp'))
    case 'game_feature_icon_rit': return getSource(require('./poker-table/table-specifications/game-feature-icon-rit.webp'))
    case 'game_feature_icon_anonymous': return getSource(require('./poker-table/table-specifications/game-feature-icon-anonymous.webp'))
    case 'game_feature_icon_bomb_pot': return getSource(require('./poker-table/table-specifications/game-feature-icon-bomb-pot.webp'))
    case 'game_feature_icon_bomb_pot_random': return getSource(require('./poker-table/table-specifications/game-feature-icon-bomb-pot-random.webp'))
    case 'rit_icon': return getSource(require('./poker-table/rit-icon.webp'))
    case 'edit_pen_icon': return getSource(require('./poker-table/edit-pen-icon.webp'))
    case 'range_slider_thumb': return getSource(require('./poker-table/range-slider-thumb.webp'))
    case 'range_slider_thumb_disabled': return getSource(require('./poker-table/range-slider-thumb-disabled.webp'))
    case 'hand_rankings_chart': return getSource(require('./poker-table/hand-rankings-chart.webp'))
    case 'modal_error_try_again': return getSource(require('./poker-table/modal-error/modal-error-try-again.webp'))
    case 'modal_error_add_cash': return getSource(require('./poker-table/modal-error/modal-error-add-cash.webp'))
    case 'modal_error_override_topup': return getSource(require('./poker-table/modal-error/modal-error-override-topup.webp'))
    case 'modal_error_already_seated': return getSource(require('./poker-table/modal-error/modal-error-already-seated.webp'))
    case 'blinds_up_container': return getSource(require('./poker-table/blinds-up-container.webp'))

    case 'image_thumb_slider_gameplay': return getSource(require('./common/thumb-slilder-gameplay.png'))
    case 'image_reanimated_thumb_slider': return getSource(require('./common/image-reanimated-thumb-slider.webp'))

    case 'winner_info_win_type_bg': return getSource(require('./poker-table/winner-info-win-type-bg.webp'))
    case 'chips_offload_icon': return getSource(require('./poker-table/chips-offload-icon.webp'))
    case 'deal_flag': return getSource(require('./poker-table/deal-flag.webp'))

    // Bomb Pot
    case 'bomb_pot_table_icon': return getSource(require('./bomb-pot/bomb-pot-table-icon.webp'))
    case 'bomb_pot_icon': return getSource(require('./bomb-pot/bomb-pot-icon.webp'))
    case 'bomb_pot_bomb': return getSource(require('./bomb-pot/bomb-pot-bomb.webp'))
    case 'bomb_pot_bomb_icon': return getSource(require('./bomb-pot/bomb-pot-bomb-icon.webp'))
    case 'bomb_pot_fixed': return getSource(require('./bomb-pot/bomb-pot-fixed.webp'))
    case 'bomb_pot_random': return getSource(require('./bomb-pot/bomb-pot-random.webp'))
    case 'bomb_pot_bb': return getSource(require('./bomb-pot/bomb-pot-bb.webp'))
    case 'bomb_pot_text': return getSource(require('./bomb-pot/bomb-pot.webp'))
    case 'bomb_pot_0': return getSource(require('./bomb-pot/bomb-pot-0.webp'))
    case 'bomb_pot_1': return getSource(require('./bomb-pot/bomb-pot-1.webp'))
    case 'bomb_pot_2': return getSource(require('./bomb-pot/bomb-pot-2.webp'))
    case 'bomb_pot_3': return getSource(require('./bomb-pot/bomb-pot-3.webp'))
    case 'bomb_pot_4': return getSource(require('./bomb-pot/bomb-pot-4.webp'))
    case 'bomb_pot_5': return getSource(require('./bomb-pot/bomb-pot-5.webp'))
    case 'bomb_pot_6': return getSource(require('./bomb-pot/bomb-pot-6.webp'))
    case 'bomb_pot_7': return getSource(require('./bomb-pot/bomb-pot-7.webp'))
    case 'bomb_pot_8': return getSource(require('./bomb-pot/bomb-pot-8.webp'))
    case 'bomb_pot_9': return getSource(require('./bomb-pot/bomb-pot-9.webp'))

    // Interactive-RIT
    case 'rit_interactive': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-interactive.webp`)
    case 'rit': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit.webp`)
    case 'rit_plus_one': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-plus-one.webp`)
    case 'image_rit_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-twice-badge.webp`)
    case 'image_rit_plus_one_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-twice-plus-one-badge.webp`)
    case 'image_run_it_once': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-once.webp`)
    case 'image_run_it_twice': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-twice.webp`)
    case 'image_run_it_thrice': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-thrice.webp`)
    case 'image_rit_action_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-action-background.webp`)
    case 'image_rit_accept': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/image-accept.webp`)
    case 'image_rit_reject': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/image-reject.webp`)
    case 'image_rit_message_time_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-message-time-background.webp`)

    // Table list common icons
    case 'icon_interactive_rit_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-interactive-rit-disabled.webp`)
    case 'icon_turbo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-turbo.webp`)
    case 'icon_turbo_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-turbo-disabled.webp`)
    case 'icon_bomb_pot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot.webp`)
    case 'icon_bomb_pot_random': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot-random.webp`)
    case 'icon_bomb_pot_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot-disabled.webp`)
    case 'icon_anonymous': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-anonymous.webp`)
    case 'icon_anonymous_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-anonymous-disabled.webp`)

    case 'splash_icon': return getSource(require('./splash-the-pot/splash-icon.webp'))
    case 'splashed_icon': return getSource(require('./splash-the-pot/splashed-icon.webp'))
    case 'splash_stats_icon': return getSource(require('./splash-the-pot/splash-stats-icon.webp'))
    case 'splash_pot_icon': return getSource(require('./splash-the-pot/splash-pot-icon.webp'))
    case 'splash_pool_icon': return getSource(require('./splash-the-pot/splash-pool-icon.webp'))
    case 'splash_pot': return getSource(require('./splash-the-pot/splash-pot.webp'))
    case 'mega_splash_pot': return getSource(require('./splash-the-pot/mega-splash-pot.webp'))
    case 'splash_winner_popup': return getSource(require('./splash-the-pot/splash-winner-popup.webp'))
    case 'outs_drawing_dead_icon':return getSource(require('./poker-table/outs-drawing-dead-icon.webp'))
    case 'background_ofc_1': return getSource(require('./ofc/background-ofc-1.webp'))
    case 'ofc_cell_badge_foul': return getSource(require('./ofc/ofc-cell-badge-foul.webp'))
    case 'ofc_cell_badge_ready': return getSource(require('./ofc/ofc-cell-badge-ready.webp'))
    case 'ofc_cell_badge_waiting_ready': return getSource(require('./ofc/ofc-cell-badge-waiting-ready.webp'))
    case 'ofc_cell_badge_waiting_rebuy': return getSource(require('./ofc/ofc-cell-badge-waiting-rebuy.webp'))
    case 'ofc_fantasy_screen_left': return getSource(require('./ofc/fantasy-start-left-screen.webp'))
    case 'ofc_fantasy_screen_right': return getSource(require('./ofc/fantasy-start-right-screen.webp'))
    case 'ofc_fantasy_screen_center': return getSource(require('./ofc/fantasy-start-center-screen.webp'))
    case 'ofc_fantasy_badge': return getSource(require('./ofc/fantasy-badge/fantasy-badge.webp'))
    case 'image_fantasy_badge_hand_history': return getSource(require('./ofc/fantasy-badge.webp'))
    case 'image_ofc_button_cross': return getSource(require('./others/cross-orange-filled-gradient.webp'))
    case 'image_ofc_button_tick': return getSource(require('./others/tick-yellow-filled-gradient.webp'))
    case 'image_ofc_rewards': return getSource(require('./others/ofc-rewards.webp'))
    case 'ofc_game_card_regular': return getSource(require('./ofc/ofc-game-card-regular.webp'))
    case 'ofc_game_card_progressive': return getSource(require('./ofc/ofc-game-card-progressive.webp'))
    case 'ofc_game_card_ultimate': return getSource(require('./ofc/ofc-game-card-ultimate.webp'))
    case 'ofc_pineapple_logo': return getSource(require('./ofc/ofc-pineapple-logo.webp'))
    case 'image_rupee_coin': return getSource(require('./ofc/rupee-coin.webp'))
    case 'image_pineapple_card': return getSource(require('./ofc/pineapple-card.webp'))
    case 'image_rupee_box': return getSource(require('./ofc/rupee-box.webp'))
    case 'image_emoji_thumbsup': return getSource(require('./ofc/emoji-thumbsup.webp'))
    case 'image_double_rupee': return getSource(require('./ofc/double-rupee.webp'))
    case 'image_ofc_micro': return getSource(require('./ofc/ofc-micro.webp'))
    case 'image_ofc_nano': return getSource(require('./ofc/ofc-nano.webp'))
    case 'image_ofc_low': return getSource(require('./ofc/ofc-low.webp'))
    case 'image_ofc_mid': return getSource(require('./ofc/ofc-mid.webp'))
    case 'image_ofc_high': return getSource(require('./ofc/ofc-high.webp'))
    case 'image_ofc_vip': return getSource(require('./ofc/ofc-vip.webp'))
    case 'image_ofc_right_arrow': return getSource(require('./ofc/right-arrow.webp'))
    case 'image_cards_hand_history_ofp': return getSource(require('./ofc/cards.webp'))
    case 'image_cash_money_rupee':return getSource(require('./ofc/cash-money-rupee.webp'))
    case 'progress_value_bg':return getSource(require('./ofc/progress-value-bg.webp'))
    case 'ofc_expiry_time_bg':return getSource(require('./ofc/ofc-expiry-time-bg.webp'))
    case 'chevron_left':return getSource(require('./ofc/chevron-left.webp'))
    case 'currency':return getSource(require('./ofc/currency.webp'))
    case 'info':return getSource(require('./ofc/info.webp'))
    case 'lock':return getSource(require('./ofc/lock.webp'))
    case 'money_med':return getSource(require('./ofc/money-med.webp'))
    case 'coin_balance':return getSource(require('./ofc/coin-balance.webp'))
    case 'no_data':return getSource(require('./ofc/no-data.webp'))
    case 'money_light_icon':return getSource(require('./ofc/money-light-icon.webp'))
    case 'money_double':return getSource(require('./ofc/money-double.webp'))
    case 'cash_money':return getSource(require('./ofc/cash-money.webp'))
    case 'note':return getSource(require('./ofc/money.webp'))
    case 'stars':return getSource(require('./ofc/stars.webp'))
    case 'sparkling':return getSource(require('./ofc/sparkling.webp'))
    case 'stopwatch':return getSource(require('./ofc/stopwatch.webp'))
    case 'upgraded':return getSource(require('./ofc/upgraded.webp'))
    case 'blinds_icon':return getSource(require('./ofc/blinds_icon.webp'))

    // Legacy User Mobile Mandate
    case 'login_infographic_bg':return getSource(require('./others/login-infographic-bg.webp'))
    case 'login_infographic_left':return getSource(require('./others/login-infographic-left.webp'))
    case 'login_infographic_right':return getSource(require('./others/login-infographic-right.webp'))
    case 'mobile_otp_infographic':return getSource(require('./others/mobile-otp-infographic.webp'))
    case 'pineapple': return getSource(require('./ofc/pineapple.webp'))
    case 'ofp_reward_block': return getSource(require('./ofc/ofp-rewards-block.webp'))
    case 'arrow_send': return getSource(require('./ofc/send.webp'))

    case 'image_cash_games_buyIn_icon': return getSource(require('./wallet/cash-games-buy-in-icon.webp'))
    case 'image_chip': return getSource(require('./wallet/chip.webp'))
    case 'image_info': return getSource(require('./wallet/info.webp'))
    case 'releasable_deposit': return getSource(require('./wallet/deposit.webp'))
    case 'releasable_bonus': return getSource(require('./wallet/releasable-bonus-title.webp'))
    case 'image_tds_applicable': return getSource(require('./wallet/other-sections/tds-applicable.webp'))
    case 'image_transactions': return getSource(require('./wallet/other-sections/my-transactions.webp'))
    case 'image_bonus': return getSource(require('./wallet/other-sections/bonus-enquiry.webp'))
    case 'image_lock': return getSource(require('./wallet/other-sections/responsible-gaming.webp'))
    case 'image_offers': return getSource(require('./wallet/other-sections/offers.webp'))
    case 'image_coins_summary': return getSource(require('./wallet/other-sections/coin-enquiry.webp'))
    case 'image_account_security': return getSource(require('./wallet/other-sections/account-security.webp'))
    case 'image_cashier_footer': return getSource(require('./wallet/cashier-footer.webp'))
    case 'image_tds_certificate': return getSource(require('./wallet/other-sections/tds-certificate.webp'))
    case 'image_redeem_gift_card': return getSource(require('./wallet/other-sections/redeem.webp'))
    case 'post_signup_bonus_icon': return getSource(require('./wallet/other-sections/referral.webp'))
    case 'image_cashier_faq': return getSource(require('./wallet/other-sections/faq.webp'))
    case 'image_cashier_wallet': return getSource(require('./wallet/cashier-wallet.webp'))
    case 'image_deposit_arrow': return getSource(require('./wallet/deposit-arrow.webp'))
    case 'image_withdraw_arrow': return getSource(require('./wallet/withdraw-arrow.webp'))
    case 'image_rewards_gift': return getSource(require('./wallet/rewards-gift.webp'))
    case 'image_unused_balance': return getSource(require('./wallet/unused-balance.webp'))
    case 'image_rewards_balance': return getSource(require('./wallet/rewards-balance.webp'))
    case 'image_practice_chips': return getSource(require('./wallet/practice-chips.webp'))
    case 'image_locked_balance': return getSource(require('./wallet/locked-balance.webp'))
    case 'image_releasable_balance': return getSource(require('./wallet/releasable-bonus.webp'))
    case 'image_withdrawable_balance': return getSource(require('./wallet/withdrawable-balance.webp'))
    case 'image_unused_balance_dark': return getSource(require('./wallet/unused-balance-dark.webp'))
    case 'image_rewards_balance_dark': return getSource(require('./wallet/rewards-balance-dark.webp'))
    case 'image_practice_chips_dark': return getSource(require('./wallet/practice-chips-dark.webp'))
    case 'image_locked_balance_dark': return getSource(require('./wallet/locked-balance-dark.webp'))
    case 'image_withdrawable_balance_dark': return getSource(require('./wallet/withdrawable-balance-dark.webp'))
    case 'image_releasable_balance_dark': return getSource(require('./wallet/releasable-bonus-dark.webp'))
    case 'tick_green': return getSource(require('./wallet/tick-green.webp'))
    case 'image_divider': return getSource(require('./wallet/divider.webp'))
    case 'filter_icon': return getSource(require('./wallet/filter.webp'))
    case 'image_password': return getSource(require('./account-security/password.webp'))
    case 'image_biometric': return getSource(require('./account-security/biometric-security.webp'))
    case 'image_bonus_blinds': return getSource(require('./ftd-bonus-details/blinds.webp'))
    case 'image_bonus_money': return getSource(require('./ftd-bonus-details/money.webp'))
    case 'image_bonus_released': return getSource(require('./ftd-bonus-details/released.webp'))
    case 'claimed_bg_confetti': return getSource(require('./ftd-bonus-details/Confetti.webp'))
    case 'released_bonus': return getSource(require('./ftd-bonus-details/bonus-released.webp'))
    case 'bonus_claimed_icon': return getSource(require('./ftd-bonus-details/bonus-claimed-icon.webp'))
    case 'bonus_claimed_text': return getSource(require('./ftd-bonus-details/bonus-claimed-text.webp'))
    case 'bonus_ledger_header_icon': return getSource(require('./ftd-bonus-details/bonus-ledger-header-icon.webp'))
    case 'casino_chip': return getSource(require('./ftd-bonus-details/casino-chip.webp'))
    case 'image_gift_card': return getSource(require('./wallet/gift-card.webp'))

    case 'game_career_banner': return getSource(require('./game-career/game-career-banner.webp'))
    case 'skill_card_header_bg_dark':  return getSource(require('./game-career/skill-card-header-bg-dark.webp'))
    case 'skill_card_header_self_bg_dark':  return getSource(require('./game-career/skill-card-header-self-bg-dark.webp'))
    case 'you_tag_blue':  return getSource(require('./common/you-tag-blue.webp'))
    case 'skill_card_versus_icon_light':  return getSource(require('./game-career/skill-card-versus-icon-light.webp'))
    case 'skill_card_versus_icon_dark':  return getSource(require('./game-career/skill-card-versus-icon-dark.webp'))
    case 'skill_score_self_score_bg':  return getSource(require('./game-career/skill-score-self-score-bg.webp'))
    case 'skill_score_leaderboard_header_bg':  return getSource(require('./game-career/skill-score-leaderboard-header-bg.webp'))
    case 'skill_card_ahead_crown':  return getSource(require('./game-career/skill-card-ahead-crown.webp'))
    case 'skill_card_rank_red_bg':  return getSource(require('./game-career/skill-card-rank-red-bg.webp'))
    case 'skill_card_rank_blue_bg':  return getSource(require('./game-career/skill-card-rank-blue-bg.webp'))

    case 'instant_withdraw_background': return getSource(require('./others/instant-withdraw-background.webp'))
    case 'deposit_code_background': return getSource(require('./others/deposit-code-background.webp'))
    case 'deposit_timer_background': return getSource(require('./others/deposit-timer-background.webp'))
    case 'reverted_image': return getSource(require('./others/reverted-image.png'))
    case 'rupee_coin_icon': return getSource(require('./others/rupee-coin-icon.webp'))
    case 'image_games_chip': return getSource(require('../../screens/home-tourney-details/assets/games-chip.webp'))
    case 'image_games_tournament_entry': return getSource(require('../../assets/images/others/tournament-entry-icon.webp'))

    case 'tourney_item_background': return getSource(require('./cashier/tourney-bg.webp'))
    case 'tourney_item_background_dark': return getSource(require('./cashier/tourney-bg-dark.webp'))
    case 'image_pay_amazon': return getSource(require('./cashier/amazon-pay-round.webp'))
    case 'image_axis': return getSource(require('./cashier/axis.webp'))
    case 'image_pay_bhim': return getSource(require('./cashier/bhim-round.webp'))
    case 'image_delete_icon': return getSource(require('./cashier/delete-icon.webp'))
    case 'image_pay_federal': return getSource(require('./cashier/federal-bank.webp'))
    case 'image_pay_generic_upi': return getSource(require('./cashier/generic-upi-round.webp'))
    case 'image_pay_generic_wallet': return getSource(require('./cashier/generic-wallet-round.webp'))
    case 'image_gpay': return getSource(require('./cashier/gpay.webp'))
    case 'image_icici': return getSource(require('./cashier/icici.webp'))
    case 'image_indian': return getSource(require('./cashier/indian-bank.webp'))
    case 'image_indusind': return getSource(require('./cashier/indusind-bank.webp'))
    case 'image_kotak': return getSource(require('./cashier/kotak.webp'))
    case 'image_mobikwik': return getSource(require('./cashier/mobikwik.webp'))
    case 'image_pay_airtel': return getSource(require('./cashier/pay-airtel-round.webp'))
    case 'image_pay_cred': return getSource(require('./cashier/pay-cred-round.webp'))
    case 'image_pay_freecharge': return getSource(require('./cashier/pay-freecharge-round.webp'))
    case 'image_pay_gpay': return getSource(require('./cashier/pay-gplay-round.webp'))
    case 'image_pay_imobile': return getSource(require('./cashier/pay-imobile.webp'))
    case 'image_pay_jio': return getSource(require('./cashier/pay-jio-round.webp'))
    case 'image_pay_ola': return getSource(require('./cashier/pay-ola-round.webp'))
    case 'image_pay_paytm': return getSource(require('./cashier/pay-paytm-round.webp'))
    case 'image_pay_payzapp': return getSource(require('./cashier/pay-payzapp-round.webp'))
    case 'image_phonepe': return getSource(require('./cashier/phonepe.webp'))
    case 'image_pay_yespay': return getSource(require('./cashier/pay-yespay-round.webp'))
    case 'image_paytm': return getSource(require('./cashier/paytm.webp'))
    case 'image_pay_phonepe': return getSource(require('./cashier/pay-phonepe-round.webp'))
    case 'image_sbi': return getSource(require('./cashier/sbi.webp'))
    case 'image_pay_whatsapp': return getSource(require('./cashier/whatsapp-round.webp'))
    case 'image_yes': return getSource(require('./cashier/yes.webp'))
    case 'gst_free_backdrop': return getSource(require('./cashier/back-drop.webp'))
    case 'gst_free_light_top_backdrop': return getSource(require('./cashier/light-top-drop.webp'))
    case 'gst_free_dark_top_backdrop': return getSource(require('./cashier/dark-top-drop.webp'))
    case 'gst_free_bottom_backdrop': return getSource(require('./cashier/bottom-drop.webp'))
    case 'image_generic_bank': return getSource(require('./cashier/generic-bank.webp'))
    case 'image_generic_bank_dark': return getSource(require('./cashier/generic-bank-dark.png'))
    case 'heart_empty': return getSource(require('./others/heart.webp'))
    case 'heart_selected': return getSource(require('./others/heart-selected.webp'))
    case 'heart_empty_dark': return getSource(require('./others/heart-empty-dark.webp'))

    case 'image_kyc_shield': return getSource(require('./kyc/shield.webp'))
    case 'image_kyc_flash': return getSource(require('./kyc/flash-icon.webp'))
    case 'image_kyc_shield_img': return getSource(require('./kyc/shield-img.webp'))
    case 'image_kyc_digilocker_img': return getSource(require('./kyc/digilocker-icon.webp'))
    case 'image_kyc_digilocker_bg': return getSource(require('./kyc/digilocker-bg.webp'))
    case 'image_kyc_info': return getSource(require('./kyc/info.webp'))
    case 'image_kyc_circle_tick': return getSource(require('./kyc/circle-tick.webp'))
    case 'image_kyc_edit_filled': return getSource(require('./kyc/edit-filled.webp'))
    case 'image_kyc_loading_left': return getSource(require('./kyc/kyc-loading-left-bg.webp'))
    case 'image_kyc_loading_right': return getSource(require('./kyc/kyc-loading-right-bg.webp'))
    case 'image_kyc_selfie_1': return getSource(require('./kyc/selfie-1.webp'))
    case 'image_kyc_selfie_2': return getSource(require('./kyc/selfie-2.webp'))
    case 'image_kyc_selfie_3': return getSource(require('./kyc/selfie-3.webp'))
    case 'image_kyc_arrow_down': return getSource(require('./kyc/chevron-right.webp'))
    case 'image_kyc_aadhaar_header': return getSource(require('./kyc/aadhaar-header.webp'))
    case 'image_kyc_bank_icon': return getSource(require('./kyc/bank-icon.webp'))
    case 'image_kyc_pan_head': return getSource(require('./kyc/pan-head.webp'))
    case 'image_kyc_passport_head': return getSource(require('./kyc/passport-head.webp'))
    case 'image_kyc_voter_card_head': return getSource(require('./kyc/voter-card-head.webp'))
    case 'image_kyc_unable_to_fetch': return getSource(require('./kyc/unable-to-fetch.webp'))
    case 'image_kyc_dl_icon': return getSource(require('./kyc/dl-icon.webp'))
    case 'image_kyc_voter_icon': return getSource(require('./kyc/voter-icon.webp'))
    case 'image_kyc_passport_icon': return getSource(require('./kyc/passport.webp'))
    case 'image_kyc_failed_icon': return getSource(require('./kyc/kyc-failed.webp'))
    case 'image_kyc_new_pending_icon': return getSource(require('./kyc/kyc-pending.webp'))
    case 'image_kyc_banned_state_icon': return getSource(require('./kyc/banned-state.webp'))
    case 'image_kyc_upload_icon': return getSource(require('./kyc/upload-icon.webp'))
    case 'image_kyc_download_icon': return getSource(require('./kyc/download-icon.webp'))
    case 'image_kyc_info_icon': return getSource(require('./kyc/info-icon.webp'))
    case 'image_kyc_support_icon': return getSource(require('./kyc/customer-service.webp'))
    case 'image_kyc_checked_icon': return getSource(require('./kyc/checkbox-checked.webp'))
    case 'image_kyc_unchecked_icon': return getSource(require('./kyc/checkbox-unchecked.webp'))
    case 'image_kyc_gallery_icon': return getSource(require('./kyc/gallery.webp'))
    case 'image_kyc_files_icon': return getSource(require('./kyc/files.webp'))
    case 'image_kyc_documents_icon': return getSource(require('./kyc/documents.webp'))
    case 'image_raf_info_banner': return getSource(require('./refer-a-friend/raf-info-banner.webp'))
    case 'image_first_rank': return getSource(require('./cashier/first-rank.webp'))
    case 'image_second_rank': return getSource(require('./cashier/second-rank.webp'))
    case 'image_third_rank': return getSource(require('./cashier/third-rank.webp'))
    case 'instant_withdraw_rounded_background': return getSource(require('./others/instant-withdraw-rounded-background.webp'))
    case 'pineapple_blue': return getSource(require('./ofc/pineapple-blue.webp'))

    case 'leaderboard_round': return getSource(require('./leaderboard/leaderboard-round.webp'))
    case 'hexagon_black': return getSource(require('./leaderboard/hexagon-black.webp'))
    case 'leaderboard_winner_round': return getSource(require('./leaderboard/leaderboard-winner-round.webp'))
    case 'leaderboard_background_1': return getSource(require('./leaderboard/background-1.webp'))
    case 'leaderboard_background_2': return getSource(require('./leaderboard/background-2.webp'))
    case 'leaderboard_background_3': return getSource(require('./leaderboard/background-3.webp'))
    case 'leaderboard_background_4': return getSource(require('./leaderboard/background-4.webp'))
    case 'ring_rank_1': return getSource(require('./leaderboard/ring-rank-1.webp'))
    case 'ring_rank_2': return getSource(require('./leaderboard/ring-rank-2.webp'))
    case 'ring_rank_3': return getSource(require('./leaderboard/ring-rank-3.webp'))
    case 'ring_rank_4': return getSource(require('./leaderboard/ring-rank-4.webp'))
    case 'text_congratulations': return getSource(require('./leaderboard/text-congratulations.webp'))
    case 'avatar_ring_rank_1': return getSource(require('./common/avatar-ring-rank-1.webp'))

    case 'rupee_coin_round_gradient': return getSource(require('./common/rupee-coin-round-gradient.webp'))
    case 'notes_three': return getSource(require('./common/notes-three.webp'))
    case 'left_quotes': return getSource(require('./common/left-quotes.webp'))
    case 'cross_white_grey': return getSource(require('./common/cross-white-grey.webp'))
    case 'coins_two_background': return getSource(require('./common/coins-two-background.webp'))
    case 'coins_two_without_background': return getSource(require('./common/coins-two-without-background.webp'))
    case 'trophy_star_background': return getSource(require('./common/trophy-star-background.webp'))
    case 'podium_star': return getSource(require('./common/podium-star.webp'))
    case 'share_filled_white': return getSource(require('./common/share-filled-white.png'))
    case 'download_filled_white': return getSource(require('./common/download-filled-white.png'))
    case 'image_bonus_kyc': return getSource(require('./kyc/bonus-kyc.webp'))
    case 'image_bonus_cash': return getSource(require('./kyc/bonus-cash.webp'))

    // icons
    case 'money_bag_green_icon_24px': return getSource(require('./icons/money-bag-green-icon-24px.webp'))
    case 'money_coins_green_yellow_icon_24px': return getSource(require('./icons/money-coins-green-yellow-icon-24px.webp'))
    case 'table_green_icon_24px': return getSource(require('./icons/table-green-icon-24px.webp'))
    case 'trophy_yellow_icon_24px': return getSource(require('./icons/trophy-yellow-icon-24px.webp'))

    // avatars
    case 'avatar_ring': return getSource(require('./avatars/avatar-ring.webp'))
    case 'npc_ring' : return getSource(require('./npc/npc-ring.webp'))
    case 'npc_badge' : return getSource(require('./npc/npc-header.webp'))
    case 'npc_trophy': return getSource(require('./npc/npc-trophy.webp'))
    case 'resp_gaming_logo': return getSource(require('./responsible-gaming/logo.webp'))
    case 'deposit_limit_logo': return getSource(require('./responsible-gaming/deposit-limit.webp'))
    case 'cash_limit_logo': return getSource(require('./responsible-gaming/cash-limit.webp'))
    case 'poker_break_logo': return getSource(require('./responsible-gaming/poker-break.webp'))
    case 'poker_table': return getSource(require('./responsible-gaming/poker-table.webp'))
    case 'support_bg': return getSource(require('./responsible-gaming/support-bg.webp'))
    case 'learn_bg': return getSource(require('./responsible-gaming/learn-bg.webp'))
    case 'gradient': return getSource(require('./responsible-gaming/gradient.webp'))
    case 'baazi_care_gradient': return getSource(require('./responsible-gaming/baazi-care-gradient.webp'))
    case 'rg_edit_icon': return getSource(require('./responsible-gaming/edit-icon.webp'))
    case 'rg_info_icon': return getSource(require('./responsible-gaming/info-icon.webp'))
    case 'rg_shield_icon': return getSource(require('./responsible-gaming/shield-icon.webp'))
    case 'rg_thumb_icon': return getSource(require('./responsible-gaming/thumb-icon.webp'))
    case 'declaration_icon': return getSource(require('./responsible-gaming/declaration-icon.webp'))
    case 'edit_hand_icon': return getSource(require('./responsible-gaming/edit-hand-icon.webp'))
    case 'limit_change_arrow': return getSource(require('./responsible-gaming/limit-change-arrow.webp'))
    case 'check_box': return getSource(require('./responsible-gaming/check-box.webp'))
    case 'check_box_selected': return getSource(require('./responsible-gaming/check-box-selected.webp'))
    case 'deposit_limit_info_icon': return getSource(require('./responsible-gaming/deposit-limit-info.webp'))

    case 'image_double_arrow': return getSource(require('./poker-table/double-arrow.webp'))
    case 'image_lock_icon': return getSource(require('./responsible-gaming/lock-icon.webp'))
    case 'image_rg_right_tick_icon': return getSource(require('./responsible-gaming/right-tick-icon.webp'))
    case 'clock': return getSource(require('./responsible-gaming/clock.webp'))
    case 'analyse_game': return getSource(require('./responsible-gaming/analyse-game.webp'))
    case 'baazi_care_expert': return getSource(require('./responsible-gaming/baazi-care-expert.webp'))
    case 'baazi_care_guidance': return getSource(require('./responsible-gaming/baazi-care-guidance.webp'))
    case 'baazi_care_learn': return getSource(require('./responsible-gaming/baazi-care-learn.webp'))
    case 'baazi_care_logo': return getSource(require('./responsible-gaming/baazi-care.webp'))
    case 'bank_roll': return getSource(require('./responsible-gaming/bank-roll.webp'))
    case 'be_responsible': return getSource(require('./responsible-gaming/be-responsible.webp'))
    case 'select_game': return getSource(require('./responsible-gaming/select-game.webp'))
    case 'poker_break_info_icon': return getSource(require('./responsible-gaming/poker-break-info.webp'))
    case 'warning': return getSource(require('./responsible-gaming/warning.webp'))

    case 'image_birthday_cake': return getSource(require('./others/birthday-cake.webp'))
    case 'image_balloons': return getSource(require('./others/balloons.webp'))
    case 'image_party_cap': return getSource(require('./others/party-cap.webp'))
    case 'image_eclipse': return getSource(require('./others/eclipse.webp'))

    case 'tournament_icon_all': return getSource(require('./tournament-icons/tournament-icon-all.webp'))
    case 'tournament_icon_default': return getSource(require('./tournament-icons/tournament-icon-default.webp'))
    case 'tournament_icon_satellite': return getSource(require('./tournament-icons/tournament-icon-satelltie.webp'))
    case 'tournament_icon_bounty': return getSource(require('./tournament-icons/tournament-icon-bounty.webp'))
    case 'tournament_icon_multi_day': return getSource(require('./tournament-icons/tournament-icon-multi-day.webp'))
    case 'tournament_icon_timer': return getSource(require('./tournament-icons/tournament-icon-timer.webp'))
    case 'tournament_money': return getSource(require('./tournament-icons/money.webp'))
    case 'tournament_ticket': return getSource(require('./tournament-icons/ticket.webp'))

    case 'game_career_winners_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/game-career-winners-banner.webp`)
    case 'poy_leaderboard_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/header-bg.webp`)
    case 'poy_leaderboard_start_in_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/starts-in-badge.webp`)
    case 'poy_leaderboard_start_in': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/starts-in-banner.webp`)
    case 'poy_leaderboard_clock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/clock.webp`)
    case 'poy_leaderboard_video_thumb': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/video-thumb.webp`)
    case 'poy_leaderboard_skill_score_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-1.webp`)
    case 'poy_leaderboard_skill_score_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-2.webp`)
    case 'poy_leaderboard_skill_score_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-3.webp`)
    case 'poy_leaderboard_skill_score_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-4.webp`)
    case 'poy_leaderboard_skill_score_5': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-5.webp`)
    case 'poy_leaderboard_skill_score_6': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-6.webp`)
    case 'poy_leaderboard_skill_score_7': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/skill-score-7.webp`)
    case 'poy_leaderboard_instagram': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/instagram.webp`)
    case 'poy_leaderboard_instagram_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/instagram-bg.webp`)
    case 'poy_leaderboard_term_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/term-icon.webp`)
    case 'poy_leaderboard_down_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/down.webp`)
    case 'poy_leaderboard_graph': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/graph.webp`)
    case 'poy_leaderboard_info_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/info-bg.webp`)
    case 'poy_leaderboard_info_home_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/info-bg-home.webp`)
    case 'poy_leaderboard_money_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/money.webp`)
    case 'poy_leaderboard_ring_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/ring-1.webp`)
    case 'poy_leaderboard_second': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/second.webp`)
    case 'poy_leaderboard_second_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/second-card.webp`)
    case 'poy_leaderboard_third_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/third.webp`)
    case 'poy_leaderboard_third_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/third-card.webp`)
    case 'poy_leaderboard_other_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/card-other.webp`)
    case 'poy_leaderboard_up_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/up.webp`)
    case 'poy_leaderboard_first_prize_info': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/first-prize-info.webp`)
    case 'image_hint': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/hint.webp`)
    case 'image_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank.webp`)
    case 'image_points': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/points.webp`)
    case 'image_sparkle':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/sparkle.webp`)
    case 'image_rank_no_change_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-no-change-bg.webp`)
    case 'image_rank_orange_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-orange-bg.webp`)
    case 'image_rank_no_change':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-no-change.webp`)
    case 'image_rank_down':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-down.webp`)
    case 'image_rank_down_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-down-bg.webp`)
    case 'image_rank_red_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-red-bg.webp`)
    case 'image_rank_up':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-up.webp`)
    case 'image_rank_up_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-up-bg.webp`)
    case 'image_rank_green_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-green-bg.webp`)
    case 'image_poy_home_tile_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-home-tile.webp`)
    case 'image_header_gradient_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/header-gradient-bg.webp`)
    case 'image_coin_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/coin-star.webp`)
    case 'image_first_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/first-card-bg.webp`)
    case 'image_second_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/second-card-bg.webp`)
    case 'image_third_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/third-card-bg.webp`)
    case 'image_first_rank_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/first-rank.webp`)
    case 'image_second_rank_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/second-rank.webp`)
    case 'image_third_rank_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/third-rank.webp`)
    case 'image_message_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/message-bg.webp`)
    case 'image_more_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/more-card.webp`)
    case 'image_rank_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-bg.webp`)
    case 'image_silver_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/silver-ring.webp`)
    case 'image_separator': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/seperator.webp`)
    case 'image_rank_drawer_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-drawer-bg.webp`)
    case 'poy_leaderboard_points_lock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/points-lock.webp`)
    case 'poy_leaderboard_message_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/message-bg-new.webp`)
    case 'poy_leaderboard_forward': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/forward.webp`)
    case 'poy_leaderboard_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/star.webp`)
    case 'poy_leaderboard_no_change_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/no-change-icon.webp`)
    case 'poy_leaderboard_poy_title': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-leaderboard-title.webp`)
    case 'poy_leaderboard_poy_point_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-point-bg.webp`)
    case 'poy_leaderboard_vertical_line': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/vertical-line.webp`)
    case 'image_more_card_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/more-card-icon.webp`)
    case 'image_poy_money': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-money.webp`)
    case 'poy_leaderboard_points_unlock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/points-unlock.webp`)
    case 'poy_leaderboard_card_line': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/card-line.webp`)
    case 'poy_leaderboard_career_tile': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-career-tile.webp`)

    case 'image_orange_warning': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/orange-warning.webp`)
    case 'image_red_warning': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/red-warning.webp`)
    case 'image_red_clock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/red-clock.webp`)

    case 'warning-white-border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/warning-white-border.webp`)
    case 'poy-image' : return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-image.webp`)

    // NPS
    case 'image_nps_rank_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/rank.webp`)
    case 'image_nps_terms_conditions': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-terms-conditions.webp`)
    case 'image_nps_bottom_icon_dark':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-bottom-tab-dark.webp`)
    case 'image_nps_bottom_icon_light':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-bottom-tab-light.webp`)
    case 'image_nps_video_thumbnail':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-video-section-thumbnail_new.webp`)
    case 'nps_daily_winner_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-daily-winners-background.webp`)
    case 'nps_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-logo.webp`)
    case 'winners_gradient_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/winners-gradient-text.webp`)
    case 'nps_gold_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/gold-medal.webp`)
    case 'nps_silver_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/silver-medal.webp`)
    case 'nps_bronze_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/bronze-medal.webp`)
    case 'nps_deal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/deal.webp`)
    case 'gold_label': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/gold-label.webp`)
    case 'silver_label': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/silver-label.webp`)
    case 'bronze_label': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/bronze-label.webp`)
    case 'nps_starting_stack': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-starting-stack.webp`)
    case 'nps_players': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-players.webp`)
    case 'nps_points_calculation_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-points-calculation-bg.webp`)
    case 'nps_offline_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-offline-header-bg.webp`)

    case 'nps_elimination_point': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-elimination-point.webp`)
    case 'nps_winners_rewards': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-winners-rewards.webp`)
    case 'nps_badge_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-1.webp`)
    case 'nps_badge_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-2.webp`)
    case 'nps_badge_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-3.webp`)
    case 'nps_badge_arrow_left': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-arrow-left.webp`)
    case 'nps_badge_arrow_right': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-arrow-right.webp`)
    case 'nps_badge_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-badge-star.webp`)
    case 'nps_start_clock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-start-clock.webp`)

    case 'nps_blinds_up': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-blinds-up.webp`)
    case 'nps_event_complete': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-event-complete.webp`)
    case 'nps_starting_stack_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-starting-stack-card.webp`)
    case 'nps_blinds_up_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-blinds-up-card.webp`)
    case 'nps_card_more_less': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-card-more-less.webp`)
    case 'nps_chill_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-chill-bg.webp`)
    case 'nps_you_state_hero_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-you-state-hero-header-bg.webp`)
    case 'nps_yours_state_hero_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-yours-state-hero-header-bg.webp`)
    case 'nps_state_hero_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-state-hero-bg.webp`)
    case 'nps_state_hero_sharing_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-state-hero-sharing-bg.webp`)
    case 'nps_state_hero_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-state-hero-ticket.webp`)
    case 'nps_top_12_players_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-top-12-players-bg.webp`)
    case 'nps_user_crown': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-user-crown.webp`)
    case 'nps_user_medal_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-user-medal-bg.webp`)
    case 'nps_user_score': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-user-score.webp`)
    case 'nps_user_money': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-user-money.webp`)
    case 'nps_fire': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-fire.webp`)
    case 'nps_status': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-status.webp`)
    case 'nps_contenders_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-contenders-bg.webp`)
    case 'nps_players_ranking_crown': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-players-ranking-crown.webp`)
    case 'nps_contenders_rank_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-contenders-rank-bg.webp`)

    case 'gold_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-rings/gold-ring.webp`)
    case 'silver_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-rings/silver-ring.webp`)
    case 'bronze_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-rings/bronze-ring.webp`)
    case 'image_nps_npc_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/npc-background.webp`)
    case 'image_nps_npc_usercard': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/npc-usercard.webp`)
    case 'image_nps_npc_gold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/medal-gold.webp`)
    case 'image_nps_npc_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/medal-silver.webp`)
    case 'image_nps_npc_bronze': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/medal-bronze.webp`)
    case 'image_nps_featured_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-featured-medal.webp`)
    case 'image_nps_more-section-arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/more-section-arrow.webp`)
    case 'image_nps_more-section-instagram': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/more-section-instagram.webp`)

    // Personalised Target
    case 'personalized_targets': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/personalized-targets.webp`)
    case 'image_hand_coin_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/hand-coin.webp`)
    case 'image_cash_money_rupees': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/cash-money-rupees.webp`)
    case 'image_pt_arrow_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-arrow-icon.webp`)
    case 'image_cash_money_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/cash-money.webp`)
    case 'image_tickets_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/tickets-icon.webp`)
    case 'image_fire_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/fire-icon.webp`)
    case 'image_clock_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/clock-icon.webp`)
    case 'image_hands_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/hands-icon.webp`)
    case 'image_blinds_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/blinds.webp`)
    case 'image_trophy_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/trophy-icon.webp`)
    case 'image_coin_circle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/coin-circle.webp`)
    case 'image_hands_circle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/hands-play-header.webp`)
    case 'image_pb_coin': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pb-coin.webp`)
    case 'image_hand_card_sm': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/hands-card-sm.webp`)
    case 'image_treasure_chest': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/treasure-chest.webp`)
    case 'image_mega_reward_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/mega-reward-bg.webp`)
    case 'image_mega_reward_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/mega-reward-icon.webp`)
    case 'image_question_mark_circle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/question-mark-circle.webp`)
    case 'image_pt_bottom_modal_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-bottom-modal-bg.webp`)
    case 'image_target_illustration': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/target-illustration.webp`)
    case 'image_pt_home_screen_tile_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-home-screen-tile-bg.webp`)
    case 'image_pt_target_icon_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-target-icon-bg.webp`)
    case 'image_pt_home_page_title_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-home-page-title-bg.webp`)
    case 'image_circle_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/circle-bg.webp`)
    case 'image_congrats_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/congrats-bg.webp`)
    case 'image_transaction_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/transaction.webp`)
    case 'image_target_details_bar_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/target-details-bar-bg.webp`)
    case 'image_target_details_bar_half_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/target-details-bar-half-bg.webp`)
    case 'image_ticket_inactive_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/ticket-inactive-icon.webp`)
    case 'image_cash_money_inactive_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/cash-money-inactive.webp`)
    case 'image_profile_drawer_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-profile-drawer-bg.webp`)
    case 'image_mega_reward_gradient_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/mega-reward-gradient-text.webp`)
    case 'image_checkered_flag': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/checkered-flag.webp`)
    case 'image_pt_faq_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/personalised-target/pt-faq-icon.webp`)
    // NPC
    case 'image_npc_no_data_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/no-data-bg.webp`)
    case 'image_npc_flight_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/flight-icon.webp`)
    case 'image_npc_no_data': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/no-data-image.webp`)
    case 'image_npc_medal_bronze': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-bronze.webp`)
    case 'image_npc_medal_gold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-gold.webp`)
    case 'image_npc_medal_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-silver.webp`)
    case 'image_npc_arrow_down': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-arrow-down.webp`)
    case 'image_npc_list_plane_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/list-plane-badge.webp`)
    case 'image_gold_medal':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-gold.webp`)
    case 'image_silver_medal':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-silver.webp`)
    case 'image_bronze_medal':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-bronze.webp`)
    case 'image_npc_medals':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-medals.webp`)
    case 'image_npc_freeroll_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-free-roll.webp`)
    case 'image_npc_cash_golden':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/cash-golden.webp`)
    case 'image_npc_cash_silver':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/cash-silver.webp`)
    case 'image_npc_medals_golden':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medals-golden.webp`)
    case 'image_npc_medals_silver':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medals-silver.webp`)
    case 'image_npc_header_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/header-bg.webp`)
    case 'image_npc_all_state_lb_header':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-all-state-lb-header.webp`)
    case 'image_npc_gold_info':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/gold-info.webp`)
    case 'image_npc_golden_star':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/golden-star.webp`)
    case 'image_npc_silver_star':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/silver-star.webp`)
    case 'image_npc_medal_bg':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-medal-bg.webp`)
    case 'image_npc_header_silver':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-header-silver.webp`)
    case 'image_npc_header_golden':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-header-golden.webp`)
    case 'image_npc_ticket':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-ticket.webp`)
    case 'npc_share_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/share-icon.webp`)
    case 'npc_player_golden_avatar': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-player-golden-avatar.webp`)
    case 'npc_player_silver_avatar': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-player-silver-avatar.webp`)
    case 'image_npc_glorification_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-glorification-bg.webp`)
    case 'image_npc_trophy_qualified': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-trophy-qualified.webp`)
    case 'image_npc_trophy': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-trophy.webp`)
    case 'image_npc_trophy_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/trophy-icon.webp`)
    case 'image_npc_congrats_glare': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/congrats-glare.webp`)
    case 'image_npc_congrats_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/congrats-glow.webp`)
    case 'micro_interaction_background_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/background-image.webp`)
    case 'micro_interaction_background_image_no_border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/background-image-no-border.webp`)
    case 'micro_interaction_gender_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/gender-image.webp`)
    case 'micro_interaction_header_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/header-image.webp`)
    case 'micro_interaction_coin_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/coin.webp`)
    case 'micro_interaction_star_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/star.webp`)
    case 'micro_interaction_rank_up_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/rank-up.webp`)
    case 'micro_interaction_rank_down_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/rank-down.webp`)
    case 'micro_interaction_itm_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/itm.webp`)
    case 'micro_interaction_itm_coin_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/itm-coin.webp`)

    // AIC images
    case 'image_aic_invitation_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-invitation-bg.webp`)
    case 'image_aic_lines_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-lines-bg.webp`)
    case 'image_aic_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-logo.webp`)
    case 'image_aic_circular_gradient': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/circular-gradient.webp`)

    // Digital Cabinet
    case 'tourney_details_trophy_base_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-base-icon.webp`)
    case 'trophy_bottom_sheet': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/bottom-sheet.webp`)
    case 'trophy_calendar': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/calendar.webp`)
    case 'trophy_rectangle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/rectangle.webp`)
    case 'trophy_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/star.webp`)
    case 'trophy_back_side': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-back-side.webp`)
    case 'trophy_front_side': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-front-side.webp`)
    case 'trophy_won_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/won-bg.webp`)
    case 'trophy_frame': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-frame.webp`)

    // trophy-main
    case 'trophy_background_image_new': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/background-image-new.webp`)
    case 'trophy_cabinet_light': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/cabinet-light.webp`)
    case 'trophy_center_tray': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/center-tray.webp`)
    case 'trophy_empty_cabinet_shelf': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/empty-cabinet-shelf.webp`)
    case 'trophy_empty_uncatagorized_list': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/empty-uncatagorized-list.webp`)
    case 'trophy_left_tray': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/left-tray.webp`)
    case 'trophy_my_cabinet_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/my-cabinet-header.webp`)
    case 'trophy_other_cabinet_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/other-cabinet-header.webp`)
    case 'trophy_right_tray': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/right-tray.webp`)
    case 'trophy_stage_lights_off': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/stage-lights-off.webp`)
    case 'trophy_stage_lights_on': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/stage-lights-on.webp`)
    case 'trophy_wooden_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/wooden-header.webp`)
    case 'trophy_header_name': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/header-name.webp`)
    case 'trophy_intro_video_thumbnail': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/cabinet-intro-video.webp`)
    case 'trophy_welcome_video_thumbnail': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/welcome-video-thumbnail.webp`)

    // trohpy-events
    case 'golden_border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/golden-border.webp`)
    case 'golden_streak': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/golden-streak.webp`)
    case 'header_plate': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/header-plate.webp`)
    case 'trophy_events_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-events-bg.webp`)
    case 'trophy_image_box': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-image-box.webp`)
    case 'trophy_events_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-events-header.webp`)

    // trophy modals
    case 'box_back_side': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/box-back-side.webp`)
    case 'box_front_side': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/box-front-side.webp`)
    case 'won': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/won.webp`)
    case 'wooden_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/wooden-bg.webp`)
    case 'trophy_share_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-share-background.webp`)
    case 'brown_border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/brown-border.webp`)
    case 'transparent_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/transparent-star.webp`)
    case 'trophy_cabinet_msite': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-cabinet-msite.webp`)

    // trophy cta
    case 'mini_cabinet_cta_empty': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/mini-cabinet-cta-empty.webp`)
    case 'mini_cabinet_cta_full': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/mini-cabinet-cta-full.webp`)
    case 'trophy_cta': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-cta.webp`)
    case 'explore_trophies_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/explore-trophies-bg.webp`)

    // NPS Career
    case 'image_2025': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-2025.webp`)
    case 'image_during_bg_nps': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-during-bg-nps.webp`)
    case 'image_is_live_now_left_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-is-live-now-left-arrow.webp`)
    case 'image_is_live_now_right_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-is-live-now-right-arrow.webp`)
    case 'image_nps': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps.webp`)
    case 'image_nps_during_left_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-during-left-arrow.webp`)
    case 'image_nps_during_right_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-during-right-arrow.webp`)
    case 'image_nps_medals': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-medals.webp`)
    case 'image_nps_skill_card_header_bg_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-skill-card-header-bg-dark.webp`)
    case 'image_nps_skill_card_header_self_bg_dark':  return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-skill-card-header-self-bg-dark.webp`)
    case 'image_nps_timer_rectangle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-timer-rectangle.webp`)
    case 'image_nps_medal_gold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-medal-gold.webp`)
    case 'image_nps_medal_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-medal-silver.webp`)
    case 'image_nps_medal_bronze': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-medal-bronze.webp`)
    case 'image_nps_not_played': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-not-played.webp`)
    case 'image_nps_tap_flip': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-tap-flip.webp`)
    case 'image_nps_lb_top_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-lb-top-bg.webp`)
    case 'image_nps_lb_first_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/first-card.webp`)
    case 'image_nps_lb_second_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/second-card.webp`)
    case 'image_nps_lb_third_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/third-card.webp`)
    case 'image_nps_lb_other_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/other-card.webp`)
    case 'image_nps_lb_qualifier': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/qualifier.webp`)
    case 'image_nps_start_in': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-starts-in.webp`)
    case 'image_nps_ipm_free_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/ipm-free-ticket.webp`)
    case 'image_nps_line_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/line-star.webp`)
    case 'image_nps_medal_circle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/medal-circle.webp`)
    case 'image_nps_my_state_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/my-state-rank.webp`)
    case 'image_nps_ticket_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/ticket-bg.webp`)
    case 'image_nps_user_grey_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/user-grey-ring.webp`)
    case 'image_nps_post_champion_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-post-champion-bg.webp`)
    case 'image_nps_post_three_medals': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-three-medals.webp`)
    case 'image_nps_champion': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/champion.webp`)
    case 'image_nps_fire_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-likes-fire-icon.webp`)

    case 'tds_promotion_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promo-icon.webp`)
    case 'tds_promotion_withdraw': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-withdraw.webp`)
    case 'tds_promotion_wallet': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-wallet.webp`)
    case 'tds_promotion_timer': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-timer.webp`)
    case 'tds_promotion_carnival_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-carnival-text.webp`)
    case 'tds_promotion_pop_up_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-pop-up-bg.webp`)
    case 'tds_progress_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-progress-bg.webp`)
    case 'tds_promotion_icon_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promotion-icon-glow.webp`)
    case 'tds_promotion_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promo-banner.webp`)

    default: return null
  }
}

const ImageMap = {}

export const getImage = (key: ImageType): CustomImageSource => {
  if (!ImageMap[key]) {
    ImageMap[key] = getImageResource(key)
  }
  return ImageMap[key]
}
