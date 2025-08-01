import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@components'
import { STATIC_IMAGE_CONFIG_BASE_URL } from '@assets'

export const AllImages = [
  'poker_tv_all_card_background',
  'poker_tv_search_byte_tag',
  'poker_tv_search_video_tag',
  'poker_tv_search_play_icon',
  'poker_tv_search_arrow',
  'poker_tv_search_tag_image',
  'poker_tv_tab_icon',
  'poker_tv_tab_icon_focused',
  'poker_tv_shorts_fire',
  'poker_tv_red_dot',
  'learn_tab_icon',
  'learn_tab_icon_focused',
  'ptv_no_content',
  'learn_widget_image',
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
  'stop_watch',
  'parent_name_adder',
  'parent_prize_adder',

  // Splash the pot
  'splash_icon',
  'splashed_icon',
  'splash_stats_icon',
  'splash_pot_icon',
  'splash_pool_icon',
  'splash_pot',
  'mega_splash_pot',
  'splash_winner_popup',

  // Splash the pot v2

  'splash_v2_icon',
  'splashed_v2_icon',
  'splash_v2_stats_icon',
  'mega_splash_background',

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
  'run_it_once',
  'rit',
  'rit_plus_one',
  'image_rit_action_background',
  'image_rit_badge',
  'image_rit_plus_one_badge',

  'image_play_icon_black',
  'image_pause_icon_black',

  // Table list common icons
  'icon_interactive_rit_disabled',
  'icon_turbo',
  'icon_turbo_disabled',
  'icon_bomb_pot',
  'icon_bomb_pot_random',
  'icon_bomb_pot_disabled',
  'icon_anonymous',
  'icon_anonymous_disabled',
  'icon_cash',

  // EV Cashout
  'ev_cashout',
  'ev_cashout_disabled',
  'ev_all_in',
  'ev_accept',
  'ev_cashout_action_background',
  'ev_cashout_background',
  'ev_rejected_background',
  'image_aof_action_all_in',
  'image_aof_action_fold',
  'ev_savings_background',
  'ev_savings_star',
  'ev_old_user_banner',
  'icon_ev_cashout',
  'icon_ev_equity',
  'icon_ev_actions',

  // Common Actions : iRIT & EV Cashout
  'image_action_orange',
  'image_action_red',
  'image_action_green',
  'image_interactive_timer_background',

  'image_interactive_run_multiple',
  'image_interactive_run_twice',
  'image_interactive_run_twice_plus',
  'image_interactive_background',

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
  'modal_error_insufficient_fund',
  'modal_error_something_went_wrong',
  'modal_error_maximum_balance',
  'blinds_up_container',
  'chips_offload_icon',
  'deal_flag',
  'hand_tag_uncheck',
  'hand_tag_check',
  'game_table_chat_icon',
  'game_table_hand_history_icon',
  'game_table_stats_icon',
  'game_table_menu_icon',
  'deal_action_button',
  'players_left_badge',
  'seat_plus',
  'seat_empty',
  'seat_reserved',
  'tourney_message_icon_bg',
  'break_timer_bg',
  'table_closed',
  'tourney_finished',
  'tourney_finished_qualifier',
  'itm_animation_coin',

  // Winner Popups New
  'winner_congrats_won_blue',
  'winner_congrats_won_bronze',
  'winner_congrats_won_gold_big',
  'winner_congrats_won_gold',
  'winner_congrats_won_grey',
  'winner_congrats_won_silver',
  'winner_money_bag',
  'winner_trophy_bronze',
  'winner_trophy_gold',
  'winner_trophy_silver',
  'winner_ticket_bronze',
  'winner_ticket_gold',
  'winner_ticket_others',
  'winner_ticket_silver',
  'winner_ticket_bg',
  'winner_trophy_big_pot',
  'winner_trophy_big_rank',
  'winner_trophy_mega_splash',
  'winner_bubble',
  'winner_multiday',
  'star_gold',
  'star_line_silver',
  'winner_bubble_refunded',
  'winner_congrats_multiday',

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

  // skill_score_versus_icon
  'skill_card_bg',
  'skill_card_stats_bg',
  'skill_score_versus_icon',
  'skill_card_stats_item_bg_single',
  'skill_card_stats_item_bg_multi',
  'skill_card_user_bg',
  'skill_card_versus_icon',
  'skill_score_label_multi_bg',
  'skill_score_label_single_bg',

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

  // ALL-In Club
  'aic_member_icon',
  'aic_member_background',
  'aic_power_up_icon',
  'aic_gaming_experience_icon',
  'aic_gaming_experience_icon_white',
  'aic_info_popup_background',
  'aic_power_up_info_background',
  'aic_power_up_benefits_background',
  'aic_gaming_experience_background',
  'aic_premium',
  'aic_locked',
  'aic_power_up_belt',
  'aic_player_power_up',
  'aic_player_power_down',
  'aic_power_up_avatar_ring',
  'aic_self_power_up_border',
  'aic_power_up_glow',
  'aic_power_up_rocket',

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
  'final_level_multiday',
  'rit_icon',
  'edit_pen_icon',
  'range_slider_thumb',
  'range_slider_thumb_disabled',
  'first_rank_icon_yellow_fill',
  'flash_thunderbolt_icon_yellow_fill',
  'hand_rankings_chart',
  'entries_icon_v2',
  'money_icon_v2',
  'paid_icon_v2',
  'prize_icon_v2',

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
  'image_frame_avatar',
  'image_frame_avatar_lb_1',
  'image_frame_avatar_lb_2',
  'image_frame_avatar_lb_3',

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

  // tournament bubble
  'bubble_icon',
  'bubble_icon_protection',
  'bubble_icon_protection_offer',

  // tournament card icons
  'tournament_icon_all',
  'tournament_icon_default',
  'tournament_icon_satellite',
  'tournament_icon_bounty',
  'tournament_icon_multi_day',
  'tournament_icon_timer',
  'tournament_icon_default_wpt',
  'tournament_icon_trophy_wpt',
  'tournament_icon_satellite_wpt',
  'tournament_icon_bounty_wpt',
  'tournament_icon_multi_day_wpt',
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
  'poy-text-25',
  // ReKyc
  'image_orange_warning',
  'image_red_warning',
  'image_red_clock',

  // Total Cashback Savings
  'image_tcs_bg_big',
  'image_total_savings',
  'image_tcs_bg',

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
  'trophy_cabinet_text',
  'trophy_cabinet_drawer_ingress',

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
  'tds_promotion_banner',
  'upi_logo',
  'image_npc_winner_state',
  'image_refund_ticket',
  'image_success_tick',

  //App feedback
  'emoji_feedback_1',
  'emoji_feedback_2',
  'emoji_feedback_3',
  'emoji_feedback_4',
  'emoji_feedback_5',

  //AIC
  'image_aic_card_non_member',
  'image_aic_card_member',
  'image_aic_card_bg',
  'images_benefits_card_bg',
  'images_power_up_card_bg',
  'image_boost_icon',
  'image_withdraw_icon',
  'image_rakeback_icon',
  'images_support_icon',
  'images_tickets_icon',
  'image_aic_letter',
  'image_aic_pb_blue_logo',
  'image_aic_pb_golden_logo',
  'image_button_gradient',

  'image_aic_invite_speaker',
  'image_aic_invite_message',
  'image_aic_icon',
  'image_aic_invite_icon',
  'image_aic_pb_icon',
  'image_aic_benefits_modal_bg',
  'image_aic_card_right_star_bg',
  'image_aic_card_bottom_star_bg',
  'image_aic_card_top_star_bg',
  'image_aic_count_circle',
  'image_aic_card_no_star_bg',
  'image_aic_discounted_ticket_bg',
  'image_aic_first_rank',
  'image_aic_trophy',
  'image_aic_money',
  'image_aic_header_bg',
  'image_aic_card_lines_bg',
  'image_aic_card_right_left_lines_bg',
  'image_aic_card_low_lines_bg',
  'image_aic_highlight_border',
  'image_gold_arrow',
  'image_aic_lock_icon',
  'image_aic_power_up_icon',
  'image_aic_lines_down',
  'image_aic_power_up_rakeback_icon',
  'image_aic_clock_icon',
  'image_aic_terms_conditions_icon',
  'image_aic_activity_tracker',
  'image_aic_arrow',
  'image_aic_membership_select_bg',
  'image_aic_logo_glow',
  'image_aic_ring',
  'image_discounted_tickets_bottom_bg',
  'image_discounted_tickets_top_bg',
  'image_aic_banner_bg',
  'image_aic_transaction_icon',
  'image_aic_drawer_banner',
  'image_aic_filter_icon',
  'image_aic_enter_icon',
  'image_aic_gradient_traingle',
  'image_aic_drawer_bg',
  'image_aic_more_bg',
  'image_aic_transparent',
  'image_aic_savings_bg',
  'image_aic_radio_checked',
  'image_aic_radio_unchecked',
  'image_aic_video_bg',
  'image_aic_rocket_glow',

  'aic_membership_pattern',
  'aic_membership_chip_pattern',
  'aic_discount_chip_bg',
  'buy_chips_price_bg_light',
  'aic_rebuy_chip_pattern',
  'aic_join_now_pattern',
  'aic_join_now_logo',
  'aic_arrow',
  'lock_icon',
  'aic_discount_chip_bg_with_pattern',
  'aic_warning_sign',
  'aic_discount_chip_bg_reverse',
  'image_aic_left_lines',

  //The Moneymaker 2025

  'image_the_moneymaker_bracelet_banner_bg',
  'image_the_moneymaker_final_table_star',
  'image_the_moneymaker_daily_tournament_winners',
  'image_the_moneymaker_rank_one',
  'image_the_moneymaker_rank_three',
  'image_the_moneymaker_final_table',
  'image_the_moneymaker_rank_two',
  'image_the_moneymaker_bracelet',
  'image_the_moneymaker_rupee_icon',
  'image_the_moneymaker_cash_icon',
  'image_the_moneymaker_winners_empty_list',
  'image_the_moneymaker_deal',

  // PSL 2025
  'psl_logo',
  'psl_auction_stream',
  'psl_down_rank',
  'psl_golden_ticket',
  'psl_gradient_title',
  'psl_leaderboard_badge',
  'psl_pillar',
  'psl_same_rank',
  'psl_ticket',
  'psl_timeline_auction',
  'psl_timeline_qualifier',
  'psl_timeline_ticket',
  'psl_timeline_trophy',
  'psl_trophy',
  'psl_up_rank',
  'psl_widget_bg_image1',
  'psl_widget_bg_image2',
  'psl_star_badge',
  'psl_main_banner',
  'psl_qualifier_bg',
  'psl_floating_button',
  'psl_claim_modal_ticket',
  'psl_claim_season',
  'psl_claim_bg_image',
  'psl_team_locked_bg',
  'psl_team_lock',
  'psl_banner_s101',
  'psl_team_logo_bg',
  'psl_about_auction',
  'psl_free_pass',
  'psl_league',
  'psl_teams',
  'psl_virtual_matches',
  'psl_bengaluru',
  'psl_deccan',
  'psl_mumbai',
  'psl_lucknow',
  'psl_gujarat',
  'psl_kolkata',
  'psl_jiostar',
  'psl_flight',
  'psl_learn',
  'psl_team_entry',
  'psl_assured_reward',
  'psl_location',
  'avatar_placeholder',
  'psl_winner_trophy',
  'psl_icon_dark',
  'psl_icon_light',
  'image_club_union',
  'mdt_prize_icon',
  'mdt_prize_container',
  'mdt_prize_container_dark',
  //My Tickets

  'image_ticket_details_time_icon',
  'image_ticket_details_info_icon',
  'image_ticket_details_warn_icon',
  'image_ticket_details_ticket_icon',
  'image_ticket_details_refund_icon',
  'image_ticket_history_default_icon',
  'image_ticket_refund_success',
  'image_ticket_refund_failure',
  'image_ticket_nudge_ticket',
  'image_ticket_nudge_right_icon',
  'image_ticket_home_bg',
  'image_ticket_home_next_icon',
  'image_ticket_home_ticket',
  'image_active_tickets_bg',
  'image_active_tickets',
  'image_active_tickets_missions_icon',
  'image_active_tickets_rewards_icon',
  'image_active_tickets_deposit_icon',
  'image_active_tickets_satty_icon',
  'ticket_card_buyin_worth',
  'ticket_card_deposit_code',
  'ticket_card_expiry',
  'default_tourney_icon',
  'image_expire_soon_section_icon',
  'other_ticket_section_icon',
  'image_history_box',
  'image_user_dimmed',
  'image_trophy_dimmed',
  'image_cash_icon_dimmed',
  'image_prize_icon_dimmed',
  'image_psl_icon',
  'image_ticket_background',
  'image_satellite_icon',
  'image_target_icon',
  'image_ticket_icon',
  'image_disabled_ticket',
  'image_empty_section',
  'time_container_tag_grey'

] as const
export type ImageType = (typeof AllImages)[number]

const getImageResource = (key: ImageType): { uri: string } | null => {
  switch (key) {
    case 'bbc_very_cold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/run-meter-very-cold.webp`)
    case 'bbc_cold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/run-meter-cold.webp`)
    case 'bbc_neutral': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/run-meter-neutral.webp`)
    case 'bbc_hot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/run-meter-hot.webp`)
    case 'bbc_very_hot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/run-meter-very-hot.webp`)
    case 'bbc_given_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/bbc-given-bg.webp`)
    case 'bbc_received_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/bbc-received-bg.webp`)
    case 'bbc_circular_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/bbc-circular-bg.webp`)
    case 'bbc_showdown_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/bbc/bbc-showdown-bg.webp`)
    case 'down_triangle_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/down-triangle-filled.webp`)
    case 'speedometer_needle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/speedometer-needle.webp`)
    case 'shahid_cards_pb_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/shahid-cards-pb-logo.webp`)
    case 'rabbit_icon_white_big': return getSource(require('./poker-table/rabbit-icon-white-big.webp'))
    case 'button_light_blue': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/button-light-blue.webp`)
    case 'suit_heart_red_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/suit-heart-red-filled.webp`)
    case 'suit_diamond_blue_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/suit-diamond-blue-filled.webp`)
    case 'suit_spade_black_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/suit-spade-black-filled.webp`)
    case 'suit_club_green_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/suit-club-green-filled.webp`)
    case 'fox_calm_greyscale': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/fox-calm-greyscale.webp`)
    case 'fox_crying_greyscale': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/fox-crying-greyscale.webp`)
    case 'shark_angry_greyscale': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/shark-angry-greyscale.webp`)
    case 'stats_graph_filled_green': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/stats-graph-green-filled.webp`)
    case 'top_score_yellow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/top-score-yellow.webp`)
    case 'history_yellow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/history-yellow.webp`)
    case 'lb_rank_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/lb-rank-1.webp`)
    case 'lb_rank_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/lb-rank-2.webp`)
    case 'lb_rank_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/lb-rank-3.webp`)
    case 'play_white_outline': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/play-white-outline.webp`)
    case 'info_white_outline': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/info-white-outline.webp`)
    case 'gift_white_outline': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/gift-white-outline.webp`)
    case 'hand_history_white_outline': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/hand-history-white-outline.webp`)
    case 'cancel_blue_solid': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/cancel-blue-solid.webp`)
    case 'verified_green': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/verified-green.webp`)
    case 'first_rank_icon_yellow_fill': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/first-rank-icon-yellow-fill.webp`)
    case 'flash_thunderbolt_icon_yellow_fill': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/flash-thunderbolt-icon-yellow-fill.webp`)

    // tournament-details
    case 'time_container_tag_orange': return getSource(require('./tournament-details/time-container-tag-orange.webp'))
    case 'time_container_tag_blue': return getSource(require('./tournament-details/time-container-tag-blue.webp'))
    case 'time_container_tag_red': return getSource(require('./tournament-details/time-container-tag-red.webp'))
    case 'time_container_tag_green': return getSource(require('./tournament-details/time-container-tag-green.webp'))
    case 'blind_level_icon': return getSource(require('./tournament-details/blind-level-icon.webp'))
    case 'blinds_up_icon': return getSource(require('./tournament-details/blinds-up-icon.webp'))
    case 'parent_name_adder': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/parent-name-adder.webp`)
    case 'parent_prize_adder': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/parent-prize-adder.webp`)
    case 'mdt_prize_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/multiday-prize-icon.webp`)
    case 'mdt_prize_container': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/multiday-prize-container.webp`)
    case 'mdt_prize_container_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/multiday-prize-container-dark.webp`)
    case 'time_container_tag_grey': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-details/time-container-tag-grey.webp`)
    case 'stop_watch': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/stop-watch.webp`)
    case 'final_level_multiday': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/final-level.webp`)

    // Poker Table
    case 'table_switch_active': return getSource(require('./poker-table/table-switch-active.webp'))
    case 'table_switch_active_ofc': return getSource(require('./poker-table/table-switch-active-ofc.webp'))
    case 'table_switch_normal': return getSource(require('./poker-table/table-switch-normal.webp'))
    case 'table_switch_normal_ofc': return getSource(require('./poker-table/table-switch-normal-ofc.webp'))
    case 'table_switch_normal_splash': return getSource(require('./poker-table/table-switch-splash.webp'))
    case 'table_switch_active_splash': return getSource(require('./poker-table/table-switch-active-splash.webp'))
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
    case 'modal_error_override_topup': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/modal-error/modal-error-override-topup.webp`)
    case 'modal_error_already_seated': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/modal-error/modal-error-already-seated.webp`)
    case 'modal_error_insufficient_fund': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/modal-error/modal-error-insufficient-fund.webp`)
    case 'modal_error_maximum_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/modal-error/modal-error-maximum-balance.webp`)
    case 'modal_error_something_went_wrong': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/modal-error/modal-error-something-went-wrong.webp`)

    case 'blinds_up_container': return getSource(require('./poker-table/blinds-up-container.webp'))

    case 'image_thumb_slider_gameplay': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/thumb-slilder-gameplay.png`)
    case 'image_reanimated_thumb_slider': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/image-reanimated-thumb-slider.webp`)

    case 'winner_info_win_type_bg': return getSource(require('./poker-table/winner-info-win-type-bg.webp'))
    case 'chips_offload_icon': return getSource(require('./poker-table/chips-offload-icon.webp'))
    case 'deal_flag': return getSource(require('./poker-table/deal-flag.webp'))
    case 'hand_tag_uncheck': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/hand-tag-uncheck.webp`)
    case 'hand_tag_check': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/hand-tag-check.webp`)
    case 'game_table_chat_icon': return getSource(require('./poker-table/game-table-chat-icon.webp'))
    case 'game_table_hand_history_icon': return getSource(require('./poker-table/game-table-hand-history-icon.webp'))
    case 'game_table_stats_icon': return getSource(require('./poker-table/game-table-stats-icon.webp'))
    case 'game_table_menu_icon': return getSource(require('./poker-table/game-table-menu-icon.webp'))
    case 'deal_action_button': return getSource(require('./poker-table/deal-action-button.webp'))
    case 'players_left_badge': return getSource(require('./poker-table/players-left-badge.webp'))
    case 'seat_plus': return getSource(require('./poker-table/seat-plus.webp'))
    case 'seat_empty': return getSource(require('./poker-table/seat-empty.webp'))
    case 'seat_reserved': return getSource(require('./poker-table/seat-reserved.webp'))
    case 'tourney_message_icon_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/tourney-messages/tourney-message-icon-bg.webp`)
    case 'break_timer_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/tourney-messages/break-timer-bg.webp`)
    case 'tourney_finished': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/tourney-messages/tourney-finished.webp`)
    case 'tourney_finished_qualifier': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/tourney-messages/tourney-finished-qualifier.webp`)
    case 'table_closed': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-table/tourney-messages/table-closed.webp`)
    case 'itm_animation_coin': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/itm-animation-coin.webp`)

    // Winner Popups
    case 'psl_winner_trophy': return getSource(require('./winner-popups/psl-winner-trophy.webp'))
    case 'winner_congrats_won_blue': return getSource(require('./winner-popups/winner-congrats-won-blue.webp'))
    case 'winner_congrats_won_bronze': return getSource(require('./winner-popups/winner-congrats-won-bronze.webp'))
    case 'winner_congrats_won_gold_big': return getSource(require('./winner-popups/winner-congrats-won-gold-big.webp'))
    case 'winner_congrats_multiday': return getSource(require('./winner-popups/winner-congrats-multiday.webp'))
    case 'winner_congrats_won_gold': return getSource(require('./winner-popups/winner-congrats-won-gold.webp'))
    case 'winner_congrats_won_grey': return getSource(require('./winner-popups/winner-congrats-won-grey.webp'))
    case 'winner_congrats_won_silver': return getSource(require('./winner-popups/winner-congrats-won-silver.webp'))
    case 'winner_bubble_refunded': return getSource(require('./winner-popups/winner-bubble-refunded.webp'))
    case 'winner_money_bag': return getSource(require('./winner-popups/winner-money-bag.webp'))
    case 'winner_trophy_bronze': return getSource(require('./winner-popups/winner-trophy-bronze.webp'))
    case 'winner_trophy_gold': return getSource(require('./winner-popups/winner-trophy-gold.webp'))
    case 'winner_trophy_silver': return getSource(require('./winner-popups/winner-trophy-silver.webp'))
    case 'winner_ticket_bronze': return getSource(require('./winner-popups/winner-ticket-bronze.webp'))
    case 'winner_ticket_gold': return getSource(require('./winner-popups/winner-ticket-gold.webp'))
    case 'winner_multiday': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/winner-popups/winner-multiday.webp`)
    case 'winner_ticket_others': return getSource(require('./winner-popups/winner-ticket-others.webp'))
    case 'winner_ticket_silver': return getSource(require('./winner-popups/winner-ticket-silver.webp'))
    case 'winner_ticket_bg': return getSource(require('./winner-popups/winner-ticket-bg.webp'))
    case 'winner_trophy_big_pot': return getSource(require('./winner-popups/winner-trophy-big-pot.webp'))
    case 'winner_trophy_big_rank': return getSource(require('./winner-popups/winner-trophy-big-rank.webp'))
    case 'winner_trophy_mega_splash': return getSource(require('./winner-popups/winner-trophy-mega-splash.webp'))
    case 'winner_bubble': return getSource(require('./winner-popups/winner-bubble.webp'))
    case 'star_gold': return getSource(require('./winner-popups/star-gold.webp'))
    case 'star_line_silver': return getSource(require('./winner-popups/star-line-silver.webp'))

    //My Tickets
    case 'image_ticket_details_time_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/expiry-timer.webp`)
    case 'image_ticket_details_info_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/info-icon.webp`)
    case 'image_ticket_details_warn_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/warning-icon.webp`)
    case 'image_ticket_details_ticket_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/other-tournament-ticket.webp`)
    case 'image_ticket_history_default_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-grayed.webp`)
    case 'image_ticket_details_refund_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/refund-modal-icon.webp`)
    case 'image_ticket_refund_success': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/refund-success.webp`)
    case 'image_ticket_refund_failure': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/refund-failure.webp`)
    case 'image_ticket_nudge_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-nudge.webp`)
    case 'image_ticket_nudge_right_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/right-arrow-icon.webp`)
    case 'image_ticket_home_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-home-bg.webp`)
    case 'image_ticket_home_next_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-home-next-icon.webp`)
    case 'image_ticket_home_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-home-ticket.webp`)
    case 'image_active_tickets_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-bg.webp`)
    case 'image_active_tickets': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/active-ticket-bg.webp`)
    case 'image_active_tickets_deposit_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/deposit-icon.webp`)
    case 'image_active_tickets_missions_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/missions-icon.webp`)
    case 'image_active_tickets_rewards_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/rewards-icon.webp`)
    case 'image_active_tickets_satty_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-icon.webp`)
    case 'ticket_card_buyin_worth': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-card-buyin-worth.webp`)
    case 'ticket_card_deposit_code': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-card-deposit-code.webp`)
    case 'ticket_card_expiry': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-card-expiry.webp`)
    case 'default_tourney_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/default-tourney-icon.webp`)
    case 'image_expire_soon_section_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/expire-soon-section-icon.webp`)
    case 'other_ticket_section_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/other-ticket-section-icon.webp`)
    case 'image_history_box': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/image-tooltip.webp`)
    case 'image_trophy_dimmed': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/trophy-dimmed.webp`)
    case 'image_user_dimmed': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/user-dimmed.webp`)
    case 'image_prize_icon_dimmed': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/prize-icon-dimmed.webp`)
    case 'image_cash_icon_dimmed': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/cash-dimmed.webp`)
    case 'image_psl_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/psl-icon.webp`)
    case 'image_ticket_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/image-ticket-background.webp`)
    case 'image_satellite_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/satellite-icon.webp`)
    case 'image_target_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-icon.webp`)
    case 'image_disabled_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/disabled-ticket.webp`)
    case 'image_empty_section': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/empty-section-image.webp`)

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
    case 'run_it_once': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-once.webp`)
    case 'rit': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit.webp`)
    case 'rit_plus_one': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-plus-one.webp`)
    case 'image_rit_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-twice-badge.webp`)
    case 'image_rit_plus_one_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/run-it-twice-plus-one-badge.webp`)
    case 'image_rit_action_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/rit-action-background.webp`)

    // Table list common icons
    case 'icon_interactive_rit_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-interactive-rit-disabled.webp`)
    case 'icon_turbo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-turbo.webp`)
    case 'icon_turbo_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-turbo-disabled.webp`)
    case 'icon_bomb_pot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot.webp`)
    case 'icon_bomb_pot_random': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot-random.webp`)
    case 'icon_bomb_pot_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-bomb-pot-disabled.webp`)
    case 'icon_anonymous': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-anonymous.webp`)
    case 'icon_anonymous_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-anonymous-disabled.webp`)
    case 'icon_cash': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/icon-cash.webp`)

    // EV Cashout
    case 'ev_cashout': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-cashout.webp`)
    case 'ev_cashout_disabled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-cashout-disabled.webp`)
    case 'ev_all_in': return getSource(require('./ev-cashout/ev-all-in.webp'))
    case 'ev_accept': return getSource(require('./ev-cashout/ev-accept.webp'))
    case 'ev_cashout_action_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-cashout-action-background.webp`)
    case 'ev_cashout_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-cashout-background.webp`)
    case 'ev_rejected_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-rejected-background.webp`)
    case 'image_aof_action_all_in': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/aof-action-all-in.webp`)
    case 'image_aof_action_fold': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/aof-action-fold.webp`)
    case 'ev_savings_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-savings-bg.webp`)
    case 'ev_savings_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-savings-star.webp`)
    case 'ev_old_user_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/ev-old-user-banner.webp`)
    case 'icon_ev_cashout': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/icon-ev-cashout.webp`)
    case 'icon_ev_equity': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/icon-ev-equity.webp`)
    case 'icon_ev_actions': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ev-cashout/icon-ev-actions.webp`)

    // Common Actions : iRIT & EV Cashout
    case 'image_action_orange': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/action-orange.webp`)
    case 'image_action_red': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/action-red.webp`)
    case 'image_action_green': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/action-green.webp`)
    case 'image_interactive_timer_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/interactive-timer-background.webp`)

    case 'image_interactive_run_multiple': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive/interactive-run-multiple.webp`)
    case 'image_interactive_run_twice': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive/interactive-run-twice.webp`)
    case 'image_interactive_run_twice_plus': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive/interactive-run-twice-plus.webp`)
    case 'image_interactive_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/interactive-rit/interactive-action-background.webp`)

    case 'outs_drawing_dead_icon': return getSource(require('./poker-table/outs-drawing-dead-icon.webp'))

    case 'splash_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-icon.webp`)
    case 'splashed_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splashed-icon.webp`)
    case 'splash_stats_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-stats-icon.webp`)
    case 'splash_pot_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-pot-icon.webp`)
    case 'splash_pool_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-pool-icon.webp`)
    case 'splash_pot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-pot.webp`)
    case 'mega_splash_pot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/mega-splash-pot.webp`)
    case 'splash_winner_popup': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-winner-popup.webp`)

    // Splash the Pot v2
    case 'splash_v2_icon': return getSource(require('./splash-the-pot-v2/splash-v2-icon.webp'))
    case 'splashed_v2_icon': return getSource(require('./splash-the-pot-v2/splashed-v2-icon.webp'))
    case 'splash_v2_stats_icon': return getSource(require('./splash-the-pot-v2/splash-v2-stats-icon.webp'))
    case 'mega_splash_background': return getSource(require('./splash-the-pot-v2/mega-splash-background.webp'))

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
    case 'image_ofc_button_cross': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/cross-orange-filled-gradient.webp`)
    case 'image_ofc_button_tick': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/tick-yellow-filled-gradient.webp`)
    case 'image_ofc_rewards': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/ofc-rewards.webp`)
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
    case 'image_cash_money_rupee': return getSource(require('./ofc/cash-money-rupee.webp'))
    case 'progress_value_bg': return getSource(require('./ofc/progress-value-bg.webp'))
    case 'ofc_expiry_time_bg': return getSource(require('./ofc/ofc-expiry-time-bg.webp'))
    case 'chevron_left': return getSource(require('./ofc/chevron-left.webp'))
    case 'currency': return getSource(require('./ofc/currency.webp'))
    case 'info': return getSource(require('./ofc/info.webp'))
    case 'lock': return getSource(require('./ofc/lock.webp'))
    case 'money_med': return getSource(require('./ofc/money-med.webp'))
    case 'coin_balance': return getSource(require('./ofc/coin-balance.webp'))
    case 'no_data': return getSource(require('./ofc/no-data.webp'))
    case 'money_light_icon': return getSource(require('./ofc/money-light-icon.webp'))
    case 'money_double': return getSource(require('./ofc/money-double.webp'))
    case 'cash_money': return getSource(require('./ofc/cash-money.webp'))
    case 'note': return getSource(require('./ofc/money.webp'))
    case 'stars': return getSource(require('./ofc/stars.webp'))
    case 'sparkling': return getSource(require('./ofc/sparkling.webp'))
    case 'stopwatch': return getSource(require('./ofc/stopwatch.webp'))
    case 'upgraded': return getSource(require('./ofc/upgraded.webp'))
    case 'blinds_icon': return getSource(require('./ofc/blinds_icon.webp'))

    // Legacy User Mobile Mandate
    case 'login_infographic_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/login-infographic-bg.webp`)
    case 'login_infographic_left': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/login-infographic-left.webp`)
    case 'login_infographic_right': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/login-infographic-right.webp`)
    case 'mobile_otp_infographic': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/mobile-otp-infographic.webp`)
    case 'pineapple': return getSource(require('./ofc/pineapple.webp'))
    case 'ofp_reward_block': return getSource(require('./ofc/ofp-rewards-block.webp'))
    case 'arrow_send': return getSource(require('./ofc/send.webp'))

    case 'image_cash_games_buyIn_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/cash-games-buy-in-icon.webp`)
    case 'image_chip': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/chip.webp`)
    case 'image_info': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/info.webp`)
    case 'releasable_deposit': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/deposit.webp`)
    case 'releasable_bonus': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/releasable-bonus-title.webp`)
    case 'image_tds_applicable': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/tds-applicable.webp`)
    case 'image_transactions': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/my-transactions.webp`)
    case 'image_bonus': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/bonus-enquiry.webp`)
    case 'image_lock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/responsible-gaming.webp`)
    case 'image_offers': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/offers.webp`)
    case 'image_coins_summary': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/coin-enquiry.webp`)
    case 'image_account_security': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/account-security.webp`)
    case 'image_cashier_footer': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/cashier-footer.webp`)
    case 'image_tds_certificate': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/tds-certificate.webp`)
    case 'image_redeem_gift_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/redeem.webp`)
    case 'post_signup_bonus_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/referral.webp`)
    case 'image_cashier_faq': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/other-sections/faq.webp`)
    case 'image_cashier_wallet': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/cashier-wallet.webp`)
    case 'image_deposit_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/deposit-arrow.webp`)
    case 'image_withdraw_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/withdraw-arrow.webp`)
    case 'image_rewards_gift': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/rewards-gift.webp`)
    case 'image_unused_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/unused-balance.webp`)
    case 'image_rewards_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/rewards-balance.webp`)
    case 'image_practice_chips': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/practice-chips.webp`)
    case 'image_locked_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/locked-balance.webp`)
    case 'image_releasable_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/releasable-bonus.webp`)
    case 'image_withdrawable_balance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/withdrawable-balance.webp`)
    case 'image_unused_balance_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/unused-balance-dark.webp`)
    case 'image_rewards_balance_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/rewards-balance-dark.webp`)
    case 'image_practice_chips_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/practice-chips-dark.webp`)
    case 'image_locked_balance_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/locked-balance-dark.webp`)
    case 'image_withdrawable_balance_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/withdrawable-balance-dark.webp`)
    case 'image_releasable_balance_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/releasable-bonus-dark.webp`)
    case 'tick_green': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/tick-green.webp`)
    case 'image_divider': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/divider.webp`)
    case 'filter_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/filter.webp`)
    case 'image_password': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/account-security/password.webp`)
    case 'image_biometric': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/account-security/biometric-security.webp`)
    case 'image_bonus_blinds': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/blinds.webp`)
    case 'image_bonus_money': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/money.webp`)
    case 'image_bonus_released': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/released.webp`)
    case 'claimed_bg_confetti': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/Confetti.webp`)
    case 'released_bonus': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/bonus-released.webp`)
    case 'bonus_claimed_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/bonus-claimed-icon.webp`)
    case 'bonus_claimed_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/bonus-claimed-text.webp`)
    case 'bonus_ledger_header_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/bonus-ledger-header-icon.webp`)
    case 'casino_chip': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ftd-bonus-details/casino-chip.webp`)
    case 'image_gift_card': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/wallet/gift-card.webp`)

    case 'game_career_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/game-career-banner.webp`)
    case 'skill_score_versus_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-score-versus-icon.webp`)
    case 'skill_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-bg.webp`)
    case 'skill_card_stats_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-stats-bg.webp`)
    case 'you_tag_blue': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/you-tag-blue.webp`)
    case 'skill_card_stats_item_bg_single': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-stats-item-bg-single.webp`)
    case 'skill_card_stats_item_bg_multi': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-stats-item-bg-multi.webp`)
    case 'skill_card_user_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-user-bg.webp`)
    case 'skill_card_versus_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-versus-icon.webp`)
    case 'skill_score_label_multi_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-score-label-multi-bg.webp`)
    case 'skill_score_label_single_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-score-label-single-bg.webp`)
    case 'skill_card_header_bg_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-header-bg-dark.webp`)
    case 'skill_card_header_self_bg_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-header-self-bg-dark.webp`)
    case 'skill_card_versus_icon_light': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-versus-icon-light.webp`)
    case 'skill_card_versus_icon_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-versus-icon-dark.webp`)
    case 'skill_score_self_score_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-score-self-score-bg.webp`)
    case 'skill_score_leaderboard_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-score-leaderboard-header-bg.webp`)
    case 'skill_card_ahead_crown': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-ahead-crown.webp`)
    case 'skill_card_rank_red_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-rank-red-bg.webp`)
    case 'skill_card_rank_blue_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/skill-card-rank-blue-bg.webp`)

    case 'instant_withdraw_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/instant-withdraw-background.webp`)
    case 'deposit_code_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/deposit-code-background.webp`)
    case 'deposit_timer_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/deposit-timer-background.webp`)
    case 'reverted_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/reverted-image.png`)
    case 'rupee_coin_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/rupee-coin-icon.webp`)
    case 'image_games_chip': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/games-chip.webp`)
    case 'image_games_tournament_entry': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/tournament-entry-icon.webp`)

    case 'tourney_item_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/tourney-bg.webp`)
    case 'tourney_item_background_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/tourney-bg-dark.webp`)
    case 'image_pay_amazon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/amazon-pay-round.webp`)
    case 'image_axis': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/axis.webp`)
    case 'image_pay_bhim': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/bhim-round.webp`)
    case 'image_delete_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/delete-icon.webp`)
    case 'image_pay_federal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/federal-bank.webp`)
    case 'image_pay_generic_upi': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/generic-upi-round.webp`)
    case 'image_pay_generic_wallet': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/generic-wallet-round.webp`)
    case 'image_gpay': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/gpay.webp`)
    case 'image_icici': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/icici.webp`)
    case 'image_indian': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/indian-bank.webp`)
    case 'image_indusind': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/indusind-bank.webp`)
    case 'image_kotak': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/kotak.webp`)
    case 'image_mobikwik': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/mobikwik.webp`)
    case 'image_pay_airtel': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-airtel-round.webp`)
    case 'image_pay_cred': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-cred-round.webp`)
    case 'image_pay_freecharge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-freecharge-round.webp`)
    case 'image_pay_gpay': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-gplay-round.webp`)
    case 'image_pay_imobile': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-imobile.webp`)
    case 'image_pay_jio': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-jio-round.webp`)
    case 'image_pay_ola': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-ola-round.webp`)
    case 'image_pay_paytm': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-paytm-round.webp`)
    case 'image_pay_payzapp': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-payzapp-round.webp`)
    case 'image_phonepe': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/phonepe.webp`)
    case 'image_pay_yespay': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-yespay-round.webp`)
    case 'image_paytm': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/paytm.webp`)
    case 'image_pay_phonepe': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/pay-phonepe-round.webp`)
    case 'image_sbi': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/sbi.webp`)
    case 'image_pay_whatsapp': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/whatsapp-round.webp`)
    case 'image_yes': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/yes.webp`)
    case 'gst_free_backdrop': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/back-drop.webp`)
    case 'gst_free_light_top_backdrop': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/light-top-drop.webp`)
    case 'gst_free_dark_top_backdrop': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/dark-top-drop.webp`)
    case 'gst_free_bottom_backdrop': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/bottom-drop.webp`)
    case 'image_generic_bank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/generic-bank.webp`)
    case 'image_generic_bank_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/generic-bank-dark.png`)
    case 'heart_empty': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/heart.webp`)
    case 'heart_selected': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/heart-selected.webp`)
    case 'heart_empty_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/heart-empty-dark.webp`)

    case 'image_kyc_shield': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/shield.webp`)
    case 'image_kyc_flash': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/flash-icon.webp`)
    case 'image_kyc_shield_img': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/shield-img.webp`)
    case 'image_kyc_digilocker_img': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/digilocker-icon.webp`)
    case 'image_kyc_digilocker_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/digilocker-bg.webp`)
    case 'image_kyc_info': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/info.webp`)
    case 'image_kyc_circle_tick': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/circle-tick.webp`)
    case 'image_kyc_edit_filled': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/edit-filled.webp`)
    case 'image_kyc_loading_left': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/kyc-loading-left-bg.webp`)
    case 'image_kyc_loading_right': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/kyc-loading-right-bg.webp`)
    case 'image_kyc_selfie_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/selfie-1.webp`)
    case 'image_kyc_selfie_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/selfie-2.webp`)
    case 'image_kyc_selfie_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/selfie-3.webp`)
    case 'image_kyc_arrow_down': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/chevron-right.webp`)
    case 'image_kyc_aadhaar_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/aadhaar-header.webp`)
    case 'image_kyc_bank_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/bank-icon.webp`)
    case 'image_kyc_pan_head': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/pan-head.webp`)
    case 'image_kyc_passport_head': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/passport-head.webp`)
    case 'image_kyc_voter_card_head': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/voter-card-head.webp`)
    case 'image_kyc_unable_to_fetch': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/unable-to-fetch.webp`)
    case 'image_kyc_dl_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/dl-icon.webp`)
    case 'image_kyc_voter_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/voter-icon.webp`)
    case 'image_kyc_passport_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/passport.webp`)
    case 'image_kyc_failed_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/kyc-failed.webp`)
    case 'image_kyc_new_pending_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/kyc-pending.webp`)
    case 'image_kyc_banned_state_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/banned-state.webp`)
    case 'image_kyc_upload_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/upload-icon.webp`)
    case 'image_kyc_download_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/download-icon.webp`)
    case 'image_kyc_info_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/info-icon.webp`)
    case 'image_kyc_support_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/customer-service.webp`)
    case 'image_kyc_checked_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/checkbox-checked.webp`)
    case 'image_kyc_unchecked_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/checkbox-unchecked.webp`)
    case 'image_kyc_gallery_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/gallery.webp`)
    case 'image_kyc_files_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/files.webp`)
    case 'image_kyc_documents_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/documents.webp`)
    case 'image_raf_info_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/refer-a-friend/raf-info-banner.webp`)
    case 'image_first_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/first-rank.webp`)
    case 'image_second_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/second-rank.webp`)
    case 'image_third_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/third-rank.webp`)
    case 'instant_withdraw_rounded_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/instant-withdraw-rounded-background.webp`)
    case 'pineapple_blue': return getSource(require('./ofc/pineapple-blue.webp'))

    case 'leaderboard_round': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/leaderboard-round.webp`)
    case 'hexagon_black': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/hexagon-black.webp`)
    case 'leaderboard_winner_round': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/leaderboard-winner-round.webp`)
    case 'leaderboard_background_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/background-1.webp`)
    case 'leaderboard_background_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/background-2.webp`)
    case 'leaderboard_background_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/background-3.webp`)
    case 'leaderboard_background_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/background-4.webp`)
    case 'ring_rank_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/ring-rank-1.webp`)
    case 'ring_rank_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/ring-rank-2.webp`)
    case 'ring_rank_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/ring-rank-3.webp`)
    case 'ring_rank_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/ring-rank-4.webp`)
    case 'text_congratulations': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/leaderboard/text-congratulations.webp`)
    case 'avatar_ring_rank_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/avatar-ring-rank-1.webp`)
    case 'image_frame_avatar': return getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring.webp'))
    case 'image_frame_avatar_lb_1': return getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-1.webp'))
    case 'image_frame_avatar_lb_2': return getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-2.webp'))
    case 'image_frame_avatar_lb_3': return getSource(require('../../screens/poker-tables/poker-table-view/blocks/block-player/assets/avatar-ring-lb-3.webp'))

    // All-In Club
    case 'aic_member_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-member-icon.webp`)
    case 'aic_member_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-member-background.webp`)
    case 'aic_power_up_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-icon.webp`)
    case 'aic_gaming_experience_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-gaming-experience-icon.webp`)
    case 'aic_gaming_experience_icon_white': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-gaming-experience-icon-white.webp`)
    case 'aic_info_popup_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-info-popup-background.webp`)
    case 'aic_power_up_info_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-info-background.webp`)
    case 'aic_power_up_benefits_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-benefits-background.webp`)
    case 'aic_gaming_experience_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-gaming-experience-background.webp`)
    case 'aic_premium': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-premium.webp`)
    case 'aic_locked': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-locked.webp`)
    case 'aic_power_up_belt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-belt.webp`)
    case 'aic_player_power_up': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-player-power-up.webp`)
    case 'aic_player_power_down': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-player-power-down.webp`)
    case 'aic_power_up_avatar_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-avatar-ring.webp`)
    case 'aic_self_power_up_border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-self-power-up-border.webp`)
    case 'aic_power_up_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-glow.webp`)
    case 'aic_power_up_rocket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-power-up-rocket.webp`)
    case 'aic_membership_pattern': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-membership-pattern.webp`)
    case 'aic_discount_chip_bg_with_pattern': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-discount-chip-bg-with-pattern.webp`)
    case 'aic_discount_chip_bg_reverse': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-discount-chip-bg-reverse.webp`)
    case 'aic_warning_sign': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-warning-sign.webp`)
    case 'aic_discount_chip_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-discount-chip-bg.webp`)
    case 'aic_membership_chip_pattern': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/membership-chip-pattern.webp`)
    case 'buy_chips_price_bg_light': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/buy-chips-price-bg-light.webp`)
    case 'aic_rebuy_chip_pattern': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-rebuy-chip-pattern.webp`)
    case 'aic_join_now_pattern': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-join-now-pattern.webp`)
    case 'aic_join_now_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-join-now-logo.webp`)
    case 'aic_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-arrow.webp`)
    case 'lock_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/lock-icon.webp`)

    case 'rupee_coin_round_gradient': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/rupee-coin-round-gradient.webp`)
    case 'notes_three': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/notes-three.webp`)
    case 'left_quotes': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/left-quotes.webp`)
    case 'cross_white_grey': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/cross-white-grey.webp`)
    case 'coins_two_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/coins-two-background.webp`)
    case 'coins_two_without_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/coins-two-without-background.webp`)
    case 'trophy_star_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/trophy-star-background.webp`)
    case 'podium_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/podium-star.webp`)
    case 'share_filled_white': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/share-filled-white.png`)
    case 'download_filled_white': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/download-filled-white.png`)
    case 'image_bonus_kyc': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/bonus-kyc.webp`)
    case 'image_bonus_cash': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/kyc/bonus-cash.webp`)

    // icons
    case 'money_bag_green_icon_24px': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/money-bag-green-icon-24px.webp`)
    case 'money_coins_green_yellow_icon_24px': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/money-coins-green-yellow-icon-24px.webp`)
    case 'table_green_icon_24px': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/table-green-icon-24px.webp`)
    case 'trophy_yellow_icon_24px': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/trophy-yellow-icon-24px.webp`)
    case 'entries_icon_v2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/entries-icon-v2.webp`)
    case 'money_icon_v2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/money-icon-v2.webp`)
    case 'paid_icon_v2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/paid-icon-v2.webp`)
    case 'prize_icon_v2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icons/prize-icon-v2.webp`)

    // avatars
    case 'avatar_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatars/avatar-ring.webp`)

    case 'resp_gaming_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/logo.webp`)
    case 'deposit_limit_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/deposit-limit.webp`)
    case 'cash_limit_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/cash-limit.webp`)
    case 'poker_break_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/poker-break.webp`)
    case 'poker_table': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/poker-table.webp`)
    case 'support_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/support-bg.webp`)
    case 'learn_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/learn-bg.webp`)
    case 'gradient': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/gradient.webp`)
    case 'baazi_care_gradient': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/baazi-care-gradient.webp`)
    case 'rg_edit_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/edit-icon.webp`)
    case 'rg_info_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/info-icon.webp`)
    case 'rg_shield_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/shield-icon.webp`)
    case 'rg_thumb_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/thumb-icon.webp`)
    case 'declaration_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/declaration-icon.webp`)
    case 'edit_hand_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/edit-hand-icon.webp`)
    case 'limit_change_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/limit-change-arrow.webp`)
    case 'check_box': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/check-box.webp`)
    case 'check_box_selected': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/check-box-selected.webp`)
    case 'deposit_limit_info_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/deposit-limit-info.webp`)
    case 'npc_ring': return getSource(require('./npc/npc-ring.webp'))
    case 'npc_badge': return getSource(require('./npc/npc-header.webp'))
    case 'npc_trophy': return getSource(require('./npc/npc-trophy.webp'))

    case 'image_double_arrow': return getSource(require('./poker-table/double-arrow.webp'))

    // Responsible gaming
    case 'image_lock_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/lock-icon.webp`)
    case 'image_rg_right_tick_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/right-tick-icon.webp`)
    case 'clock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/clock.webp`)
    case 'analyse_game': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/analyse-game.webp`)
    case 'baazi_care_expert': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/baazi-care-expert.webp`)
    case 'baazi_care_guidance': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/baazi-care-guidance.webp`)
    case 'baazi_care_learn': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/baazi-care-learn.webp`)
    case 'baazi_care_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/baazi-care.webp`)
    case 'bank_roll': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/bank-roll.webp`)
    case 'be_responsible': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/be-responsible.webp`)
    case 'select_game': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/select-game.webp`)
    case 'poker_break_info_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/poker-break-info.webp`)
    case 'warning': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/responsible-gaming/warning.webp`)

    case 'image_birthday_cake': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/birthday-cake.webp`)
    case 'image_balloons': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/balloons.webp`)
    case 'image_party_cap': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/party-cap.webp`)
    case 'image_eclipse': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/eclipse.webp`)

    case 'tournament_icon_all': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-all.webp`)
    case 'tournament_icon_default': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-default.webp`)
    case 'tournament_icon_satellite': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-satelltie.webp`)
    case 'tournament_icon_bounty': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-bounty.webp`)
    case 'tournament_icon_multi_day': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-multi-day.webp`)
    case 'tournament_icon_timer': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-timer.webp`)
    case 'tournament_icon_default_wpt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-default-wpt.webp`)
    case 'tournament_icon_trophy_wpt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-wpt-trophy.webp`)
    case 'tournament_icon_satellite_wpt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-satelltie-wpt.webp`)
    case 'tournament_icon_bounty_wpt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-bounty-wpt.webp`)
    case 'tournament_icon_multi_day_wpt': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/tournament-icon-multi-day-wpt.webp`)

    case 'tournament_money': return getSource(require('./tournament-icons/money.webp'))
    case 'tournament_ticket': return getSource(require('./tournament-icons/ticket.webp'))
    case 'psl_icon_light': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/psl-icon-light.webp`)
    case 'psl_icon_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-icons/psl-icon-dark.webp`)

    // tournament bubble
    case 'bubble_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-bubble/bubble-icon.webp`)
    case 'bubble_icon_protection': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-bubble/bubble-icon-protection.webp`)
    case 'bubble_icon_protection_offer': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament-bubble/bubble-icon-protection-offer.webp`)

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
    case 'image_sparkle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/sparkle.webp`)
    case 'image_rank_no_change_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-no-change-bg.webp`)
    case 'image_rank_orange_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-orange-bg.webp`)
    case 'image_rank_no_change': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-no-change.webp`)
    case 'image_rank_down': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-down.webp`)
    case 'image_rank_down_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-down-bg.webp`)
    case 'image_rank_red_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-red-bg.webp`)
    case 'image_rank_up': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-up.webp`)
    case 'image_rank_up_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-up-bg.webp`)
    case 'image_rank_green_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/rank-green-bg.webp`)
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
    case 'poy-image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-image.webp`)
    case 'poy-text-25': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poy-leaderboard/poy-text.webp`)

    // NPS
    case 'image_nps_rank_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/rank.webp`)
    case 'image_nps_terms_conditions': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-terms-conditions.webp`)
    case 'image_nps_bottom_icon_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-bottom-tab-dark.webp`)
    case 'image_nps_bottom_icon_light': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-bottom-tab-light.webp`)
    case 'image_nps_video_thumbnail': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/nps/nps-video-section-thumbnail_new.webp`)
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

    // Total Cashback Savings
    case 'image_tcs_bg_big': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/tcs-bg-big.webp`)
    case 'image_total_savings': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/total-savings.webp`)
    case 'image_tcs_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/tcs-savings-nudge.webp`)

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
    case 'image_gold_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-gold.webp`)
    case 'image_silver_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-silver.webp`)
    case 'image_bronze_medal': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medal-bronze.webp`)
    case 'image_npc_medals': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-medals.webp`)
    case 'image_npc_freeroll_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-free-roll.webp`)
    case 'image_npc_cash_golden': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/cash-golden.webp`)
    case 'image_npc_cash_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/cash-silver.webp`)
    case 'image_npc_medals_golden': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medals-golden.webp`)
    case 'image_npc_medals_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/medals-silver.webp`)
    case 'image_npc_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/image-npc-state-leaderboard-bg.webp`)
    case 'image_npc_all_state_lb_header': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-all-state-lb-header.webp`)
    case 'image_npc_gold_info': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/gold-info.webp`)
    case 'image_npc_golden_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/golden-star.webp`)
    case 'image_npc_silver_star': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/silver-star.webp`)
    case 'image_npc_medal_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-medal-bg.webp`)
    case 'image_npc_header_silver': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-header-silver.webp`)
    case 'image_npc_header_golden': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-header-golden.webp`)
    case 'image_npc_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-ticket.webp`)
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
    case 'mini_cabinet_cta_empty': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/mini-cabinet-cta-empty-new.webp`)
    case 'mini_cabinet_cta_full': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/mini-cabinet-cta-full-new.webp`)
    case 'trophy_cta': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-cta-new.webp`)
    case 'explore_trophies_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/explore-trophies-bg.webp`)
    case 'trophy_cabinet_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/trophy-cabinet-text.webp`)
    case 'trophy_cabinet_drawer_ingress': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/digital-cabinet/drawer-header-cabinet-ingress.webp`)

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
    case 'image_nps_skill_card_header_self_bg_dark': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/game-career/image-nps-skill-card-header-self-bg-dark.webp`)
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
    case 'image_aic_card_non_member': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-non-member.webp`)
    case 'image_aic_card_member': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-member.webp`)
    case 'image_aic_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-bg.webp`)
    case 'images_benefits_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/benefits-cards-bg.webp`)
    case 'images_power_up_card_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/power-up-card-bg.webp`)
    case 'image_boost_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/boost-icon.webp`)
    case 'image_withdraw_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/withdraw-icon.webp`)
    case 'image_rakeback_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/rakeback-icon.webp`)
    case 'images_support_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/support-icon.webp`)
    case 'images_tickets_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/tickets-icon.webp`)
    case 'image_aic_letter': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/letter.webp`)
    case 'image_button_gradient': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/button-gradient.webp`)
    case 'image_aic_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-icon.webp`)
    case 'image_aic_invite_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/invite-icon.webp`)
    case 'image_aic_pb_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-pb-icon.webp`)
    case 'image_aic_benefits_modal_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/benefits-modal-bg.webp`)
    case 'image_aic_card_right_star_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-right-star-bg.webp`)
    case 'image_aic_card_bottom_star_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-bottom-star-bg.webp`)
    case 'image_aic_card_top_star_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-top-star-bg.webp`)
    case 'image_aic_count_circle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-count-circle.webp`)
    case 'image_aic_card_no_star_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-no-star-bg.webp`)
    case 'image_aic_discounted_ticket_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/discounted-ticket-bg.webp`)
    case 'image_aic_first_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-first-rank.webp`)
    case 'image_aic_trophy': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-trophy.webp`)
    case 'image_aic_money': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-money.webp`)
    case 'image_aic_header_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/header-bg.webp`)
    case 'image_aic_card_lines_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-lines-bg.webp`)
    case 'image_aic_card_right_left_lines_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-right-left-lines-bg.webp`)
    case 'image_aic_pb_blue_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/pb-blue.webp`)
    case 'image_aic_pb_golden_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/pb-golden.webp`)
    case 'image_aic_invite_speaker': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/invite-speaker.webp`)
    case 'image_aic_invite_message': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/invite-message.webp`)
    case 'image_aic_card_low_lines_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-low-lines-bg.webp`)
    case 'image_aic_highlight_border': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-highlight-border.webp`)
    case 'image_gold_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/gold-arrow.webp`)
    case 'image_aic_lock_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-lock-icon.webp`)
    case 'image_aic_power_up_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/power-up-icon.webp`)
    case 'image_aic_lines_down': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/lines-down.webp`)
    case 'image_aic_power_up_rakeback_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/power-up-rakeback-icon.webp`)
    case 'image_aic_clock_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-clock-icon.webp`)
    case 'image_aic_terms_conditions_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/terms-condition-icon.webp`)
    case 'image_aic_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-arrow.webp`)
    case 'image_aic_membership_select_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/membership-select-bg.webp`)
    case 'image_aic_logo_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-logo-glow.webp`)
    case 'image_aic_ring': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-ring.webp`)
    case 'image_aic_activity_tracker': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-activity-tracker1.webp`)
    case 'image_discounted_tickets_bottom_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/discounted-tickets-bottom-bg.webp`)
    case 'image_discounted_tickets_top_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/discounted-tickets-top-bg.webp`)
    case 'image_aic_banner_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-banner-bg.webp`)
    case 'image_aic_transaction_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-cashier-icon.webp`)
    case 'image_aic_drawer_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-drawer-banner.webp`)
    case 'image_aic_filter_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-filter-icon.webp`)
    case 'image_aic_enter_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-enter-icon.webp`)
    case 'image_aic_gradient_traingle': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-gradient-triangle.webp`)
    case 'image_aic_drawer_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-drawer-bg.webp`)
    case 'image_aic_more_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-more-bg.webp`)
    case 'image_aic_transparent': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-transparent.webp`)
    case 'image_aic_savings_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-savings-bg.webp`)
    case 'image_aic_left_lines': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-left-lines.webp`)
    case 'image_aic_radio_checked': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-radio-checked.webp`)
    case 'image_aic_radio_unchecked': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-radio-unchecked.webp`)
    case 'image_aic_video_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-video-bg.webp`)
    case 'image_aic_rocket_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-rocket-glow.webp`)

    case 'tds_promotion_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promo-icon.webp`)
    case 'tds_promotion_withdraw': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-withdraw.webp`)
    case 'tds_promotion_wallet': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-wallet.webp`)
    case 'tds_promotion_timer': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-timer.webp`)
    case 'tds_promotion_carnival_text': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-carnival-text.webp`)
    case 'tds_promotion_pop_up_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-pop-up-bg.webp`)
    case 'tds_progress_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-progress-bg.webp`)
    case 'tds_promotion_icon_glow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promotion-icon-glow.webp`)
    case 'tds_promotion_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tds-promotion/tds-promo-banner.webp`)
    case 'upi_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/cashier/upi-logo.webp`)

    case 'image_npc_winner_state': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/npc/npc-winner-state.webp`)
    case 'image_refund_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/refund-ticket.webp`)
    case 'image_success_tick': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/success-tick.webp`)

    // app feedback
    case 'emoji_feedback_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/app-feedback/emoji-feedback-1.webp`)
    case 'emoji_feedback_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/app-feedback/emoji-feedback-2.webp`)
    case 'emoji_feedback_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/app-feedback/emoji-feedback-3.webp`)
    case 'emoji_feedback_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/app-feedback/emoji-feedback-4.webp`)
    case 'emoji_feedback_5': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/app-feedback/emoji-feedback-5.webp`)

    //pokertv
    case 'ptv_no_content': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/ptv-no-content.webp`)
    case 'poker_tv_tab_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/poker-tv-tab-icon.webp`)
    case 'poker_tv_tab_icon_focused': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/poker-tv-tab-icon-focused.webp`)
    case 'learn_tab_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/learn-tab-icon.webp`)
    case 'learn_tab_icon_focused': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/learn-tab-icon-focused.webp`)
    case 'learn_widget_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/learn-widget-image.webp`)
    case 'poker_tv_shorts_fire': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/shorts-fire.webp`)
    case 'poker_tv_red_dot': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/poker-tv-red-dot.webp`)
    case 'poker_tv_all_card_background': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/all-filter-card-background.webp`)
    case 'poker_tv_search_byte_tag': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/byte-tag.webp`)
    case 'poker_tv_search_video_tag': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/video-tag.webp`)
    case 'poker_tv_search_play_icon': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/play-icon.webp`)
    case 'poker_tv_search_arrow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/right-diagonal-arrow.webp`)
    case 'poker_tv_search_tag_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/poker-tv/tag-image.webp`)

    //PSL 2025
    case 'psl_auction_stream': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-auction-stream.webp`)
    case 'psl_down_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-down-rank.webp`)
    case 'psl_golden_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-golden-ticket.webp`)
    case 'psl_gradient_title': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-gradient-title.webp`)
    case 'psl_leaderboard_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-leaderboard-badge.webp`)
    case 'psl_pillar': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-pillar.webp`)
    case 'psl_same_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-same-rank.webp`)
    case 'psl_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-ticket.webp`)
    case 'psl_timeline_auction': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-timeline-auction.webp`)
    case 'psl_timeline_qualifier': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-timeline-qualifier.webp`)
    case 'psl_timeline_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-timeline-ticket.webp`)
    case 'psl_timeline_trophy': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-timeline-trophy.webp`)
    case 'psl_trophy': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-trophy.webp`)
    case 'psl_up_rank': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-up-rank.webp`)
    case 'psl_widget_bg_image1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-widget-bg-image1.webp`)
    case 'psl_widget_bg_image2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-widget-bg-image2.webp`)
    case 'psl_star_badge': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-star-badge.webp`)
    case 'psl_main_banner': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-main-banner.webp`)
    case 'psl_qualifier_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-qualifier-bg.webp`)
    case 'psl_floating_button': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-floating-button.webp`)
    case 'psl_claim_modal_ticket': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-claim-modal-ticket.webp`)
    case 'psl_claim_season': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-claim-season.webp`)
    case 'psl_claim_bg_image': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-claim-bg-image.webp`)
    case 'psl_team_locked_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-team-locked-bg.webp`)
    case 'psl_team_lock': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-lock.webp`)
    case 'psl_banner_s101': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-banner-s101.webp`)
    case 'psl_team_logo_bg': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-team-logo-bg.webp`)
    case 'avatar_placeholder': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/avatar-placeholder.webp`)
    case 'psl_logo': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-logo.webp`)
    case 'psl_about_auction': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-about-auction.webp`)
    case 'psl_free_pass': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-free-pass.webp`)
    case 'psl_league': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-league.webp`)
    case 'psl_teams': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-teams.webp`)
    case 'psl_virtual_matches': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-virtual-matches.webp`)
    case 'psl_bengaluru': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-bengaluru.webp`)
    case 'psl_deccan': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-deccan.webp`)
    case 'psl_mumbai': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-mumbai.webp`)
    case 'psl_lucknow': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-lucknow.webp`)
    case 'psl_gujarat': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-gujarat.webp`)
    case 'psl_kolkata': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-kolkata.webp`)
    case 'psl_jiostar': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-jiostar.webp`)

    // PSL new
    case 'psl_flight': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-flight.webp`)
    case 'psl_learn': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-learn.webp`)
    case 'psl_team_entry': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-team-entry.webp`)
    case 'psl_assured_reward': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-assured-reward.webp`)
    case 'psl_location': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-location.webp`)

    case 'image_club_union': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/club-union.webp`)

    default: return null
  }
}

export const remoteImageMap: Record<string, { uri: string } | null> = {
  // Common Assets
  'image_games_tournament_prize': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/tournament-prize-icon.webp`),
  'image_games_tournament_entry': getImageResource('image_games_tournament_entry'), // Reused
  'image_games_tournament_players': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/tournament-players-icon.webp`),
  'image_games_rupee': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/rupee.webp`),
  'image_games_recommended': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/recommended.webp`),
  'image_table_link': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/table-link-image.webp`),
  'logo_pb_blue_white': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/pb-logo-blue-white.webp`),
  'logo_pb_blue_black': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/pb-logo-blue-black.webp`),
  'logo_pb_white_white': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/pb-logo-white-white.webp`),
  'image_tournament_first_prize': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/others/tournament-first-prize-icon.webp`),
  'image_leaderboard_stats_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/background.webp`),

  'image_vip_congrats_backdrop': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/vip-congrats-backdrop.webp`),

  'image_leaderboard_stats_active_badge': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/active-badge.png`),

  'image_button_inner_shadow_green': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/buttons/button-inner-shadow/button-inner-shadow-green.webp`),
  'image_button_inner_shadow_red': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/buttons/button-inner-shadow/button-inner-shadow-red.webp`),
  'image_button_inner_shadow_orange': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/buttons/button-inner-shadow/button-inner-shadow-orange.webp`),

  'image_cash_games_blinds_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/cash-games/cash-game-list-item/cash-games-blinds-icon.png`),
  'image_cash_games_players_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/cash-games/cash-game-list-item/cash-games-players-icon.png`),

  'image_leaderboard_background_purple': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/leaderboard-bg-purple.webp`),

  'image_refer_invite_illustration': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/invite-friends-illustration.webp`),

  'image_refer_nudge_illustration': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/nudge-illustration.webp`),

  'image_withdrawable_earnings': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/withdrawable-earnings.webp`),

  'update_username_avatar_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/update-username-banner/update-username-avatar-background.webp`),

  'image_personalised_target': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-profile-drawer-tile/personalised-target.webp`),

  'expired_target_milestone_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-target-milestone-bg.webp`),

  'image_micro_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/micro-stake-background/micro-stake-background.webp`),
  'image_low_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/low-stake-background/low-stake-background.webp`),
  'image_nano_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/nano-stake-background/nano-stake-background.webp`),
  'image_mid_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/mid-stake-background/mid-stake-background.webp`),
  'image_high_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/high-stake-background/high-stake-background.webp`),

  'image_user_rank_winning_micro': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-winning-micro/user-rank-winning-micro.webp`),
  'image_user_rank_winning_low': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-winning-low/user-rank-winning-low.webp`),
  'image_user_rank_winning_mid': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-winning-mid/user-rank-winning-mid.webp`),
  'image_user_rank_winning_nano': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-winning-nano/user-rank-winning-nano.webp`),
  'image_user_rank_winning_high': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-winning-high/user-rank-winning-high.webp`),

  'image_blue_oval_shape': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/blue-oval-shape.webp`),
  'nano-header-image': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/nano-header-image.webp`),
  'image_purple_oval_shape': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/purple-oval-shape.webp`),
  'image_dark_yellow_oval_shape': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/dark-yellow-oval-shape.webp`),
  'image_red_oval_shape': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/red-oval-shape.webp`),
  'image_vip_oval_shape': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/vip-oval-shape.webp`),
  'image_congratulations': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-components/leaderboard-congratulations/congratulations.webp`),

  'image_time_bank_rule_1': getSource(require('../../screens/poker-tables/poker-table-view/assets/time-bank-rule-1.webp')),
  'image_time_bank_rule_2': getSource(require('../../screens/poker-tables/poker-table-view/assets/time-bank-rule-2.webp')),

  'image_cash_item_leaderboard': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/cash-games/cash-game-list-item/leaderboard-icon.webp`),

  // Winner Popups
  'image_bad_beat_hand_info_header_left': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/header_left.webp`),
  'image_bad_beat_hand_info_header_right': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/header_right.webp`),
  'image_bad_beat_hand_info_header_vs': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/vs.webp`),
  'image_bad_beat_allin-flop': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/allin-flop.webp`),
  'image_bad_beat_allin_pre_flop': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/allin-pre-flop.webp`),
  'image_bad_beat_allin_turn': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/allin-turn.webp`),
  'image_bad_beat_hand_info_footer_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/footer-bg.webp`),
  'image_bad_beat_bg_win_loss': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/ic_won_or_lost_bg.webp`),

  // BBC game type icons

  'image_bad_beat_tournament': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/tournament.webp`),

  // BBC rank images
  'image_bad_beat_full_house': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/full-house.webp`),

  'image_bad_beat_straight_flush': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/straight-flush.webp`),
  'image_bad_beat_royal_flush': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/royal-flush.webp`),

  // BBC hand info header
  'image_bad_beat_given_unsel': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-list-header/given-unselected.webp`),
  'image_bad_beat_received_unsel': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-list-header/received-unselected.webp`),
  'image_bad_beat_given_sel': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-list-header/given-selected.webp`),
  'image_bad_beat_received_sel': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-list-header/received-selected.webp`),

  'image_video_play_button': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-common-modal/video-play-button.webp`),

  'image_given_number_0': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_0.webp`),
  'image_given_number_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_1.webp`),
  'image_given_number_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_2.webp`),
  'image_given_number_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_3.webp`),
  'image_given_number_4': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_4.webp`),
  'image_given_number_5': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_5.webp`),
  'image_given_number_6': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_6.webp`),
  'image_given_number_7': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_7.webp`),
  'image_given_number_8': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_8.webp`),
  'image_given_number_9': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/given_number_9.webp`),

  'image_recieved_number_0': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_0.webp`),
  'image_recieved_number_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_1.webp`),
  'image_recieved_number_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_2.webp`),
  'image_recieved_number_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_3.webp`),
  'image_recieved_number_4': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_4.webp`),
  'image_recieved_number_5': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_5.webp`),
  'image_recieved_number_6': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_6.webp`),
  'image_recieved_number_7': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_7.webp`),
  'image_recieved_number_8': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_8.webp`),
  'image_recieved_number_9': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/animated-numbers-with-images/recieved_number_9.webp`),

  // Home Screen
  'image_nps_music_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/nps-icon.webp`),
  'image_payment_nudge_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/transaction-icon.webp`),
  'image_placeholder_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/placeholder-image-dark.webp`),
  'image_placeholder_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/placeholder-image-light.webp`),
  'username_alert': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/alert.webp`),

  'header_wallet': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-home/header-wallet.webp`),

  'image_app_launch_splash_placeholder': getSource(require('../../screens/app-launch/app-launch-main/assets/splash-image.webp')),
  'image_door': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/door.webp`),
  'image_mode_prod': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/mode-prod.webp`),
  'image_mode_stage': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/mode-stage.webp`),
  'image_mode_test': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/mode-test.webp`),
  'image_ready': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/ready.webp`),
  'image_storybook': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-debug/storybook.webp`),
  'image_playing_cards': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/playing-cards/playing_cards.webp`),
  'image_suit': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/suit/suit.webp`),

  'image_leaderboard_stats_coin': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/coin.png`),
  'image_leaderboard_stats_ledger': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/ledger.png`),
  'image_leaderboard_stats_lic': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/lic.png`),
  'image_leaderboard_stats_money': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/money.png`),
  'image_leaderboard_stats_rank': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/rank.png`),
  'image_leaderboard_stats_trophy': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-user-stats/trophy.png`),
  'image_empty_box': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/empty-box.webp`),
  'micro-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/micro-stake-container/micro-stake-container.webp`),
  'low-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/low-stake-container/low-stake-container.webp`),
  'nano-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/nano-stake-container/nano-stake-container.webp`),
  'mid-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/mid-stake-container/mid-stake-container.webp`),
  'high-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/high-stake-container/high-stake-container.webp`),
  'vip-stake-container': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/vip-stake-container.webp`),
  'vip_stake_list_back': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/vip-list-item-back.webp`),

  'image_shining_star': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/star-shine.webp`),
  'image_cash_games_buy_in_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-tickets/cash-games-buy-in-icon.png`),
  'image_guest_auto_logout': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/guest-screens/guest-auto-logout/guest-auto-logout.png`),
  'image_alarm_clock': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/alarm-clock.webp`),
  'image_blind_structure': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/blind-structure.webp`),
  'image_game_cards': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/game-cards.png`),
  'image_games_chip': getImageResource('image_games_chip'), // Reused
  'image_money': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/money.png`),
  'image_question': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/question.png`),
  'image_star': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/star.png`),
  'image_bug': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/bug.webp`),
  'image_shadow_card': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-card/shadow/card-shadow.webp`),
  'image_card_placeholder': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-card/shadow/card-placeholder.webp`),
  'image_checkbox_checked': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/rn-elements/checked.png`),
  'image_checkbox_unchecked': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/rn-elements/unchecked.png`),
  'image_aof_allin_tile': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/all-in-or-fold/aof-game-list-item/aof-tile-allin.webp`),
  'image_aof_fold_tile': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/all-in-or-fold/aof-game-list-item/aof-tile-fold.webp`),
  'image_aof_buyin_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games/components/aof-buy-in-modal/aof-buy-in-bg.webp`),

  'image_cash': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history/cash/cash.webp`),
  'image_cash_new': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history/cash-new/cash-new.webp`),
  'image_coin': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history/coin/coin.webp`),
  'image_hands': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history/hands/hands.webp`),
  'image_total_winnings': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-user-model/total-winnings/total-winnings.webp`),
  'image_buy_in_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-tickets-details/components/list-item/buy-in-icon.png`),
  'image_money_earned': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/friends-invited/money-earned/money-earned.webp`),

  'image_leaderboard_daily_winnings_banner': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/banner-icon.png`),
  'image_leaderboard_daily_winnings_no_winning': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/no-winnings.png`),
  'image_leaderboard_daily_winnings_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/leaderboard-homepage-bg.png`), // Missing
  'image_leaderboard_background_blue': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/leaderboard-bg-blue.webp`),
  'image_leaderboard_background_green': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-daily-winnings/leaderboard-bg-green.webp`),
  'image_tourney_cup': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-winners/tourney-icon/tourney-icon.png`),
  'image_share': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games/share.png`),
  'image_timer_left': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games/time-left.png`),
  'image_red_delete': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games/red-delete.png`),
  'image_blue_tick': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games/blue-tick.png`),
  'blinds_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/blinds-icon.png`),
  'player_logo_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/player-logo-icon.png`),
  'stakes_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/stakes-icon.png`),
  'anonymous_available_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/anonymous-available-icon.webp`),
  'rit_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/rit-icon.png`),
  'straddle_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/straddle-icon.png`),
  'image_open_table_white': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-highlight-active-table/open-table-icon-white.png`),
  'image_open_table_yellow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-highlight-active-table/open-table-icon-yellow.png`),

  'image_hermes_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/hermes-logo.png`),
  'image_ios_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/ios-logo.png`),
  'image_android_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/android-logo.png`),
  'image_no_internet': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/no-internet.webp`),
  'image_no_results': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/no-results.webp`),
  'image_no_chats': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/no-chats.webp`),
  'image_no_leaderboard': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/no-leaderboards.webp`),
  'image_no_private_tables': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/no-private-tables.webp`),
  'image_cash_emoji': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/generic-error-lottie/cash-emoji.webp`),
  'progress_drag_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/linear-progress/slider-drag-arrow.png`),
  'progress_drag_icon_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/linear-progress/slider-drag-arrow-dark.png`),

  'image_ribbon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/custom-animated-button-with-lottie/ribbon.png`),
  'image_arrow_forward': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/start-tutorial/arrow-forward.webp`),
  'image_start_tutorial_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/start-tutorial/start-tutorial-background.webp`),
  'image_learn_poker': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/start-tutorial/learn-poker.webp`),
  'image_all_active_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney/all-active-icon.png`),
  'image_nps_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney/nps-icon.png`),
  'image_ppl_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney/ppl-icon.png`),
  'image_satellites_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney/satellites-icon.png`),

  'image_tournament_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/tournament-default-icon.webp`),
  'image_satellite_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/tournament-ticket-icon.webp`),
  'image_bounty_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/tournament-bounty-icon.webp`),
  'image_multi_day_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/tournament-multi-day-icon.webp`),
  'image_timer_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/tournament-timer-icon.png`),
  'image_ribbon_lower': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/ribbon-lower.png`),
  'image_ribbon_upper': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/ribbon-upper.png`),
  'image_small_cup_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/small-cup-icon.png`),
  'image_ticket_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/tourney/tourney-list-item/ticket-icon.png`),

  'image_no_user': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/image-no-user.webp`),
  'image_leaderboard_badge_one': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-special-series/leaderboard/leaderboard-badge-one.png`),
  'image_leaderboard_badge_two': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-special-series/leaderboard/leaderboard-badge-two.png`),
  'image_leaderboard_badge_three': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-special-series/leaderboard/leaderboard-badge-three.png`),

  'image_play_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/audio-player-component/play.png`),
  'image_pause_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/audio-player-component/pause.png`),

  'image_play_icon_black': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/home-music/play-black.webp`),
  'image_pause_icon_black': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/home-music/pause-black.webp`),

  'image_time_bomb': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/time-bomb/time-bomb.webp`),
  'image_first_position_win': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/1st/1st.webp`),
  'image_player': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/player/player.webp`),
  'image_sng_regular_speed': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/regular-speed/h-turbo.webp`),
  'image_sng_turbo_speed': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/turbo/h-turbo.webp`),
  'image_sng_hyper_turbo_speed': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/hyper-turbo/hh-turbo.webp`),
  'image_sng_all_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/all-icon.webp`),
  'image_sng_heads_up_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/heads-up-icon.webp`),
  'image_sng_multi_way_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/multi-way-icon.webp`),
  'image_prize_ticket_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-sit-and-go/prize-ticket/prize-ticket.webp`),

  // Filters
  'image_filter_holdem': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-holdem.webp`),
  'image_filter_plo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-plo.webp`),
  'image_filter_super_holdem': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-super-holdem.webp`),
  'image_filter_low': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-low.webp`),
  'image_filter_mid': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-mid.webp`),
  'image_filter_high': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-high.webp`),
  'image_filter_vip': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-vip.webp`),
  'image_filter_fast': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-fast.webp`),
  'image_filter_aof': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-aof.webp`),
  'image_filter_featured': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-featured.webp`),
  'image_filter_my_ticket': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/my-tickets/ticket-nudge.webp`),
  'image_filter_finished': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-finished.webp`),
  'image_filter_started': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-started.webp`),
  'image_filter_satellite': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-satellite.webp`),
  'image_filter_upcoming': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-upcoming.webp`),
  'image_filter_buy_in': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-buy-in.webp`),
  'image_filter_my_tourney': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/filter-buttons-new/filter-icon-my-tourney.webp`),

  'image_refer_invite_banner': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/invite-banner/refer-invite-banner.png`),
  'image_code_copy': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/invite-banner/Copy.png`),
  'image_whatsapp_white': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/invite-banner/Whatsapp.png`),
  'images_arrow_right': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/arrow-right.webp`),
  'image_bonus_left': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/bonus-left.webp`),
  'image_byot': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/byot.webp`),
  'image_check_earnings': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/check-earnings.webp`),
  'image_earn_more': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/earn-more.webp`),

  'image_refer_invite_left': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/invite-left.webp`),
  'image_more_merrier': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/more-merrier.webp`),
  'image_next_milestone': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/next-milestone.webp`),

  'image_refer_hiw_performance': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/performance-bonus.webp`),
  'image_share_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/raf-share.webp`),
  'images_refer_kyc': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/refer-kyc.webp`),
  'image_refer_target': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/refer-&-earn/refer-target.webp`),

  'image_refer_nudge_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-more-refer-a-friend/friends-invited/nudge-icon.png`),
  'image_footer_referral_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/navigation/icon-footer-tab/footer-refer-icon.webp`),
  'image_referral_empty_screen': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/referral-reward-popup-modal/refer-and-earn-empty-screen.webp`),
  'image_referral_popup_modal': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/referral-reward-popup-modal/refer-and-earn-popup-modal.webp`),
  'image_star_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/referral-reward-popup-modal/star.webp`),

  'image_placeholder': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/custom-native-components/placeholder-image.jpg`),
  'image_placeholder_transparent': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/custom-native-components/placeholder-image-transparent.png`),

  'image_satellite_step_satty': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-satellite-explanation/step-satty.webp`),
  'image_satellite_tickets': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-satellite-explanation/tickets.webp`),
  'image_satellite_multi_flight': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-satellite-explanation/multi-flight.webp`),
  'image_no_internet_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/oge-authorization/no-internet.webp`),
  'image_bulb': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/screen-blocker/bulb.webp`),
  'baazi_fair_play': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/screen-blocker/baazi-fair-play.webp`),
  'image_zoom_list': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games/zoom-card-icon.png`),
  'image_switch_logo_yellow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games/switch-logo-yellow.webp`),
  'tick_circle': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/screen-blocker/tick-circle.webp`),
  'image_aof_tag': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history/allin-fold/allin-fold-tag.webp`),

  'more_app_appearance_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-app-appearnace-icon.webp`),
  'more_game_settings_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-game-settings-icon.webp`),
  'more_app_updates_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-app-updates-icon.webp`),
  'more_app_music_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-app-music-icon.webp`),
  'more_security_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-security-icon.webp`),
  'more_invite_friends_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-invite-friends-icon.webp`),
  'more_careers_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-careers-icon.webp`),
  'more_helpdesk_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-helpdesk-icon.webp`),
  'more_legality_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-legality-icon.webp`),
  'more_logout_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-logout-icon.webp`),
  'more_poker_school_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-poker-school-icon.webp`),
  'more_privacy_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-privacy-icon.webp`),
  'more_responsible_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-responsible-icon.webp`),
  'more_rng_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-rng-icon.webp`),
  'more_terms_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-terms-icon.webp`),
  'more_about_us_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-about-us-icon.webp`),
  'heart_attack_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/heart-attack.webp`),
  'more_how_to_play_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-how-to-play-icon.webp`),
  'more_fairplay_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-main/more-fairplay-icon.webp`),

  'image_confetti': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/confetti.png`),
  'image_ftd_unlocked': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/open-lock.png`),
  'image_ftd_poker_table': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/poker-table.png`),
  'image_ftd_coins_cash': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/coins-cash.png`),
  'image_ftd_casino': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/casino-app.png`),

  'ftd_home_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/ftd-bonus-tile-view/ftd-bg.png`),
  'image_ftd_release': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-card/image-ftd-release.png`),
  'my_career_score': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-game-profile/score.png`),
  'my_career_clock': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-game-profile/clock.png`),
  'image_turbo_tag_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/turbo-tag-light.webp`),
  'image_turbo_tag_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/turbo-tag-dark.webp`),
  'image_turbo_tag_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/turbo-tag-bg.webp`),
  'image_heads_up_tag_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/heads-up-tag-light.webp`),
  'image_heads_up_tag_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-cash-games-item-modal/heads-up-tag-dark.webp`),

  'update_username_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/update-username-banner/update-username-background.webp`),

  'edit_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/edit_icon.png`),
  'bonus_image': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/post-signup-bonus/bonus_image.png`),
  'how_to_play_tile_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/how-to-play-tile-view/learn-video.webp`),
  'welcome_page': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/welcome-page.webp`),
  'image_pokerbaazi': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/pokerbaazi.webp`),
  'beg_player_button': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/beg-player-button.webp`),
  'pro_player_button': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/pro-player-button.webp`),
  'beg_player_avatar': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/beg-player-avatar.webp`),
  'pro_player_avatar': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/pro-player-avatar.webp`),
  'arrow_select': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/welcome-user/arrow-select.webp`),
  'beg_user_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/beg-user-bg.webp`),
  'pro_user_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/pro-user-bg.webp`),
  'achievements_badge_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/achievements-badge-bg.webp`),
  'image_poker_excellence': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/poker-excellence.webp`),
  'image_poker_usercount': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/poker-usercount.webp`),
  'image_poker_prizemoney': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/loading-experience/poker-prizemoney.webp`),

  'close_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-home/close-icon.webp`),
  'full_screen_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-home/full-screen-icon.webp`),

  'poker_school_intro_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-school-intro/poker-school-intro-bg.webp`),
  'poker_school_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-school-intro/poker-school-icon.webp`),

  'image_target_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-profile-drawer-tile/target-icon.webp`),
  'image_right_arrow_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-profile-drawer-tile/right-target-arrow.webp`),
  'target_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-bottom-modal/target-background.webp`),
  'target_details_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/target-details-bg.webp`),
  'close_circle_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/close-circle.webp`),
  'target_coins': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/target-coins.webp`),
  'progress_coin': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/progress-coin.webp`),
  'progress_head': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/progress-head.webp`),
  'claim_milestone_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/claim-milestone-bg.webp`),
  'milestone_claimed': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-claimed.webp`),
  'thin_check': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/thin-check.webp`),
  'milestone_money': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-money.webp`),
  'milestone_coin_shadow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-coin-shadow.webp`),
  'money_coin': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/money-coin.webp`),
  'expired_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-bg.webp`),
  'expired_bg_overlay': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-bg-overlay.webp`),
  'expired_tag': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-tag.webp`),
  'expired_details_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-details-bg.webp`),

  'target_summary_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/target-summary-bg.webp`),
  'target_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/target-icon.webp`),
  'no_claim_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/no-claim-icon.webp`),
  'active_target_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/active-target-bg.webp`),
  'active_target_overlay': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/active-target-overlay.webp`),
  'active_target_tag': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/active-target-tag.webp`),
  'recent_claim_target_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/recent-claim-icon.webp`),
  'target_trophy': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/target-trophy.webp`),
  'no_active_target': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-target-summary/no-active-target.webp`),
  'image_coins_stack': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-home-screen-tile/coins-stack.webp`),
  'image_target': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/personalised-targets-home-screen-tile/target.webp`),
  'image_ticket_stub_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-all-tickets/ticket-stub-bg.webp`),
  'image_dotted_divider': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-all-tickets/dotted-divider-line.webp`),
  'no_claimed_details': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-coins-ledger/no-claimed-details.webp`),
  'target_claim_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/claim-bg.webp`),
  'app_theme_auto': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-theme/app-theme-auto.webp`),
  'app_theme_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-theme/app-theme-light.webp`),
  'app_theme_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-settings/app-settings-theme/app-theme-dark.webp`),
  'milestone_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-1.webp`),
  'milestone_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-2.webp`),
  'milestone_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-3.webp`),
  'milestone_4': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-4.webp`),
  'milestone_5': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/milestone-5.webp`),
  'td_arc_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/td-arc-bg.webp`),
  'target_details_header_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/target-details-header-bg.webp`),
  'expired_target_header_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-expired-targets/expired-target-header-bg.webp`),
  'image_claimed_milestone_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/completed-icon.webp`),

  'image_prize_hint': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/personalised-targets-target-details/claim-hint.webp`),

  'image_payment_failed': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/payment-nudge/payment-failed.webp`),
  'image_payment_success': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/payment-nudge/payment-success.webp`),
  'image_payment_in_progress': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/payment-nudge/payment-inprogress.webp`),
  'image_buyIn_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/buyIn-icon.webp`),
  'image_leaderboard_flag': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-flag.webp`),
  'image_coin_stack_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/coins.webp`),
  'image_rank_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/rank.webp`),
  'image_is_live_in': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/live-in.webp`),
  'image_leaderboard_not_started': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-not-started.webp`),
  'image_nps_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/nps-leaderboard-bg.webp`),
  'image_nps_gold_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/gold-medal.webp`),
  'image_nps_silver_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/silver-medal.webp`),
  'image_nps_bronze_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/bronze-medal.webp`),
  'image_lic_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/lic-1.webp`),
  'image_lic_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/lic-2.webp`),
  'image_lic_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/lic-3.webp`),
  'image_question_circle': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/question-circle.webp`),
  'image_recent_winning_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/recent-winning-bg.webp`),
  'image_no_winning': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/no-winning.webp`),
  'image_winnings': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/winnings.webp`),
  'image_leaderboard_money': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/money.webp`),
  'image_leaderboard_rank': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/rank.webp`),
  'image_insurance': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/insurance.webp`),
  'image_calendar': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/calender.webp`),
  'image_is_active': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/active-dot.webp`),
  'image_profit_micro': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/profits-micro/profits_micro.webp`),
  'image_profit_low': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/profits-low/profits_low.webp`),
  'image_profit_mid': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/profits-mid/profits_mid.webp`),
  'image_profit_high': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/profits-high/profits_high.webp`),
  'leaderboard_button': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/leaderboard-button/leaderboard-button.webp`),
  'image_leaderboard_medal_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/gold-medal.webp`),
  'image_leaderboard_medal_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/silver-medal.webp`),
  'image_leaderboard_medal_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/bronze-medal.webp`),

  'image_vip_stake_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/vip-stake-background.webp`),

  'image_user_rank_vip_backdrop': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/rank-item-vip-backdrop.webp`),
  'image_user_rank_winner_vip_backdrop': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/user-rank-vip-winner-backdrop.webp`),

  'image_sun_rays': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/sun-rays.webp`),
  'image_big_arrow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/big-arrow.webp`),
  'image_vip_arrow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/vip-arrow-right.webp`),
  'image_double_quote': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/double-quote.webp`),
  'image_money_bag_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/money-bag.webp`),
  'image_left_quote': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/my-leaderboard/left-double-quote.webp`),
  'image_gold_person': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/gold-person.webp`),
  'image_sun': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/sun-icon/sun-icon.webp`),
  'image_chip_micro': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/chip-micro.webp`),
  'image_chip_low': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/chip-low.webp`),
  'image_chip_mid': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/chip-mid.webp`),
  'image_chip_high': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/chip-high.webp`),
  'image_chip_vip': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/chip-vip.webp`),
  'image_small_cup_3d_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard/trophy-3d.webp`),

  'image_deal_icon_lobby': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-tourney-details/components/deal-making/deal-icon-tourney.webp`),

  'image_nps_bottom_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/navigation/tab-bar-icon-nps/nps-bottom-icon.png`),
  'image_glowing_tab': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/custom-animated-tab/glowing-tab.webp`),

  'image_super_holdem_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/game-list/cash-games/cash-game-list-item/super-holdem-logo.webp`),

  'image_bbc_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/bbc-icon.webp`),
  'image_fingerprint_thumb': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/slide-to-unlock/fingerprint-button.webp`),
  'image_biometrics_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/authorization/authorization-biometrics/biometrics-bg.webp`),

  // BBC game type icons
  'image_bad_beat_aof': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/aof.webp`),
  'image_bad_beat_cash_blue': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/cash-blue.webp`),
  'image_bad_beat_cash': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/cash.webp`),
  'image_bad_beat_freeroll': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/freeroll.webp`),
  'image_bad_beat_switch': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/switch.webp`),
  'image_bad_beat_practice': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/practice.webp`),
  'image_bad_beat_sng': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/sng.webp`),

  // BBC rank images
  'image_bad_beat_high_card': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/high-card.webp`),
  'image_bad_beat_pair': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/pair.webp`),
  'image_bad_beat_two_pair': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/two-pair.webp`),
  'image_bad_beat_3_kind': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/3-ofa-kind.webp`),
  'image_bad_beat_straight': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/straight.webp`),
  'image_bad_beat_flush': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/flush.webp`),
  'image_bad_beat_4_kind': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/bad-beat-hand-info-card/4-ofa-kind.webp`),

  // BBC hand info header
  'image_background_pattern': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/showdown-hands/bg-pattern.webp`),
  'image_total_hands_circle': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/showdown-hands/total-hands.webp`),
  'image_run_meter_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/run-meter/run-meter-icon.webp`),
  'image_run_meter_text_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/run-meter/run-meter-text-bg.webp`),
  'image_my_bad_beats_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/my-bad-beats/my-bad-beats-bg.webp`),
  'image_bad_beat_blur_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/components/my-bad-beats/my-bad-beats-blur-bg.webp`),
  'image_no_bad_beat_given': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/no-bad-beat-given.webp`),
  'image_no_bad_beat_received': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/bad-beat-counter/no-bad-beat-received.webp`),
  'image_drawer_ev_line_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history-item-modal/ev-chop-line-bg.webp`),
  'image_drawer_ev_line_bg_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-hand-history-item-modal/ev-chop-line-bg-dark.webp`),

  // poker-tv
  'view_all_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-component/view-all-icon.webp`),
  'play_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-component/play-icon.webp`),
  'series_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-component/series-icon.webp`),
  'share_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-component/share-icon.png`),
  'thumbnail_sample': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/video-component/thumbnail.png`),
  'image_learn_tab_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/navigation/poker-tv-navigator/learn-tab-icon.webp`),
  'image_learn_tab_icon_focused': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/navigation/poker-tv-navigator/learn-tab-icon-focused.webp`),
  'image_poker_tv_tab_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/navigation/poker-tv-navigator/poker-tv-tab-icon.webp`),
  'image_poker_tv_tab_icon_focused': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/navigation/poker-tv-navigator/poker-tv-tab-icon-focused.webp`),
  'image_translate_english': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-tv-video-details/translate-english.webp`),
  'image_translate_hindi': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-tv-video-details/translate-hindi.webp`),
  'image_poker_shorts_play': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-tv-shorts/play.webp`),
  'image_poker_tv_no_content': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/poker-tv-home/components/poker-tv-empty-list-component/poker-tv-no-content.webp`),

  // facebook picture
  'facebook_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/facebook.webp`),
  'facebook_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/facebook-background.webp`),
  'sync_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/sync-light.webp`),
  'sync_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/sync-dark.webp`),
  'delete_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/delete-light.webp`),
  'delete_dark': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-my-info-modal/delete-dark.webp`),

  'image_leaderboard_plo_tile': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/plo-tile.webp`),
  'image_leaderboard_my_leaderboard_tile': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/my-leaderboard-tile.webp`),
  'image_leaderboard_texas_tile': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/texas-tile.webp`),
  'image_trophy': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/trophy.webp`),
  'image_leaderboard_badge': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/badge.webp`),
  'image_leaderboard_coins': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/drawer-leaderboard-v2/coins.webp`),

  // Leaderboard winnings
  'image_trophy_lb': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-winnings/trophy.webp`),
  'image_coins_lb': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/leaderboard-winnings/coins.webp`),

  // Private table images
  'image_private_home_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/private-home-header-image.webp`),
  'image_private_join_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/private-join-header-image.webp`),
  'image_private_share_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/private-share-header-image.webp`),
  'join_table_cta': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/join-table-cta.webp`),
  'create_table_cta': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/create-table-cta.webp`),
  'join_cta': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/join-cta.webp`),
  'private_plus_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/create-plus-icon.webp`),
  'private_searchbar': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/search-bar.webp`),
  'private_delete_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/home-private-games-v2/delete-icon.webp`),

  // MoneyMaker Images
  'medal_rank_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/medal-rank-1.webp`),
  'medal_rank_2': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/medal-rank-2.webp`),
  'medal_rank_3': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/medal-rank-3.webp`),
  'money_maker_gold_ring': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/money-maker-gold-ring.webp`),
  'money_maker_silver_ring': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/money-maker-silver-ring.webp`),
  'money_maker_bronze_ring': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/money-maker-bronze-ring.webp`),
  'silver_label': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/silver-label.webp`),
  'bronze_label': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/bronze-label.webp`),
  'gold_label': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/money-maker/gold-label.webp`),
  'image_chip_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/header-add-cash-button/chip.webp`),
  'image_no_notifications': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/app-inbox/no-notifications.webp`),

  // Missions
  'image_missions_money_bag': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/missions/money-bag.webp`),
  'image_missions_target_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/missions/missions-target.webp`),
  'image_missions_coins_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/missions/missions-coins.webp`),
  'image_missions_screen_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/missions/missions-bg.webp`),
  'image_missions_rewards_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/missions/reward-bg.webp`),
  'image_mission_dart': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/mission-dart.webp`),
  'image_mission_dart_light': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/lobby-drawer/mission-dart-light.webp`),
  'image_no_missions': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/missions/no-missions.webp`),

  // Raise A Bug Images
  'image_technical_issue': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/components/raise-a-bug-category-list/technical-issue.webp`),
  'image_unfair_gameplay': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/components/raise-a-bug-category-list/unfair-gameplay.webp`),
  'image_report_issue': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/components/raise-a-bug-ingress-button/report-issue.webp`),
  'image_success_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/success.webp`),
  'image_failed_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/error.webp`),
  'image_warning_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raise-a-bug/warning.webp`),

  // refer a friend
  'image_reward_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/reward-icon.webp`),
  'image_clock_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/clock.webp`),
  'image_cash_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/cash.webp`),
  'image_whatsapp': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/whatsapp.webp`),
  'image_contacts': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/contacts.webp`),
  'image_blue_share': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/share.webp`),
  'image_white_share': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/share-white.webp`),
  'image_connector': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-with-referral/connector.webp`),
  'image_player_single': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-without-referral/player.webp`),
  'image_player_two': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-without-referral/player-two.webp`),
  'image_player_three': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-without-referral/player-three.webp`),
  'image_player_multi': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-without-referral/player-multi.webp`),
  'image_down_arrow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/raf-without-referral/down-arrow.webp`),

  // Tournament Winners
  'image_amount_background': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/amount-background.webp`),
  'image_winner_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/winner-header.webp`),
  'image_winner_card_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/winner-card-background.webp`),
  'image_champion_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/champion-header.webp`),
  'image_deal': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners-final-table/deal.webp`),
  'image_ipm_logo': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/ipm-logo.webp`),
  'image_profile_last_item': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/profile-circles.webp`),
  'image_ipm_main_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/background.webp`),
  'image_ipm_main_bg_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/header.webp`),
  'image_gradient_arrow': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/gradient-arrow.webp`),
  'image_gradient_divider': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/gradient-divider.webp`),
  'image_profile_share': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/ipm-share-icon.webp`),
  'image_final_table_screen_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners-final-table/final-table-bg.webp`),
  'image_last_card_data': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/last-card-data.webp`),
  'image_ipm_no_internet': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/tournament-winners/something-went-wrong-ipm.webp`),

  // GOAT Winners
  'image_goat_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/bg-top.webp`),
  'image_goat_main': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/bg-bottom.webp`),
  'image_goat_card': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/card-bg.webp`),
  'image_goat_amount_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/divider.webp`),
  'image_goat_gradient_divider': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/decorative-divider.webp`),
  'image_goat_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-bg.webp`),
  'image_goat_share': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-share.webp`),
  'image_goat_summary_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-summary-bg.webp`),
  'image_goat_summary_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-summary-header.webp`),
  'image_goat_rank_one': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-one.webp`),
  'image_goat_rank_two': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-two.webp`),
  'image_goat_rank_three': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-three.webp`),
  'image_goat_rank_four': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-four.webp`),
  'image_goat_rank_five': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-five.webp`),
  'image_goat_rank_six': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-six.webp`),
  'image_goat_rank_seven': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-seven.webp`),
  'image_goat_rank_eight': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-rank-eight.webp`),
  'image_goat_rank_summary': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/screens/goat-winners/goat-summary.webp`),

  // The Money Maker 2025

  'image_the_moneymaker_bracelet_banner_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/bracelet-banner-bg.webp`),
  'image_the_moneymaker_final_table_star': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-final-table-star.webp`),
  'image_the_moneymaker_daily_tournament_winners': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-winners.webp`),
  'image_the_moneymaker_rank_one': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-rank-one.webp`),
  'image_the_moneymaker_rank_three': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-rank-three.webp`),
  'image_the_moneymaker_final_table': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/final-table.webp`),
  'image_the_moneymaker_rank_two': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-rank-two.webp`),
  'image_the_moneymaker_bracelet': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-bracelet.webp`),
  'image_the_moneymaker_rupee_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-rupee-icon.webp`),
  'image_the_moneymaker_cash_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-cash-icon.webp`),
  'image_the_moneymaker_winners_empty_list': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/winners-empty-list.webp`),
  'image_the_moneymaker_deal': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-deal.webp`),
  'image_the_moneymaker_glory_banner': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/the-moneymaker-2025/money-maker-glory-banner.webp`),

  // TCOC
  'image_tcoc_middlebanner': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/middle-banner.webp`),
  'image_tcoc_middlebanner_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/midvideobanner-bg.webp`),
  'image_tcoc_more_section_instagram': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/more-section-instagram.webp`),
  'image_tcoc_more_section_youtube': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/more-section-youtube.webp`),
  'image_tcoc_opencircuit': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/open-circuit.webp`),
  'image_tcoc_daily_tournaments_winner': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-daily-tournaments-winner.webp`),
  'image_tcoc_daily_winners': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-daily-winners.webp`),
  'image_tcoc_deal_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-deal-icon.webp`),
  'image_tcoc_final_table': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-final-table.webp`),
  'image_tcoc_leaderboard_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-bg.webp`),
  'image_tcoc_leaderboard_first_prize_info': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-first-prize-info.webp`),
  'image_tcoc_leaderboard_header': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-header.webp`),
  'image_tcoc_leaderboard_rank_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-rank-1.webp`),
  'image_tcoc_start': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-start.webp`),
  'image_tcoc_winning_amount_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-winning-amount-bg.webp`),
  'image_tcoc_circuit_hall_of_fame': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-circuit-hall-of-fame.webp`),
  'image_tcoc_deal_done': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-deal-done.webp`),
  'image_tcoc_leaderboard_main_bg': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-main-bg.webp`),
  'image_tcoc_leaderboard_points': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-leaderboard-points.webp`),
  'image_tcoc_money': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tcoc/tcoc-money.webp`)
}

export type RemoteImageType = (keyof typeof remoteImageMap)

const ImageMap = {}

export const getImage = (key: ImageType | RemoteImageType): CustomImageSource => {
  if (remoteImageMap[key] && !ImageMap[key]) {
    ImageMap[key] = remoteImageMap[key]
  } else if (!ImageMap[key]) {
    ImageMap[key] = getImageResource(key as ImageType)
  }
  return ImageMap[key]
}

export const TIMER_BG_ASPECT_RATIO = 927 / 218
export const TOURNEY_MESSAGE_ICON_BG_ASPECT_RATIO = 413 / 137
