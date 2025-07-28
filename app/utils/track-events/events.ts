const TRACK_EVENTS_SCHOOL = {
  // POKER SCHOOL EVENTS
  POKER_SCHOOL_LANGUAGE_CHOICE: 'language_choice',
  POKER_SCHOOL_COURSE_CLICKED: 'course_clicked',
  POKER_SCHOOL_COURSE_COMPLETED: 'course_completed',
  FOOTER_LIST: 'footer_list',
  HAMBURGER_MENU_CLICKED: 'hamburger_menu_clicked',
  NEXT_CLICKED: 'next_clicked',
  VIEW_SOLUTION_CLICKED: 'view_solution_clicked',
  QUIZ_STARTED: 'quiz_started',
  QUIZ_SUBMITTED: 'quiz_submitted',
  FEEDS_FILTER_CLICKED: 'Feeds_filter_clicked',
  COURSES_FILTER_LANGUAGE: 'courses_filter_language',
  COURSES_FILTER_AUDIENCE: 'courses_filter_audience',
  VIDEO_CLICKED: 'video_clicked',
  VIDEO_VIEW_100: 'video_view_100_percent',
  VIDEO_VIEW_75: 'video_view_75_percent',
  VIDEO_VIEW_50: 'video_view_50_percent',
  VIDEO_VIEW_25: 'video_view_25_percent',
  PROFILE_CLICKED: 'profile_clicked',
  QUIZ_CLICKED: 'quiz_clicked',
  COURSES_CLICKED: 'courses_clicked',
  FREE_LESSONS_CLICKED: 'free_lessons_clicked',
  FREE_QUIZ_CLICKED: 'free_quizzes_clicked'
}

const TRUECALLER_EVENTS = {
  TRUECALLER_INITIATED_BY_USER: 'truecaller_initiated_by_user',
  TRUECALLER_DETECTED: 'truecaller_detected',
  TRUECALLER_ACCEPTED: 'truecaller_accepted',
  TRUECALLER_DENIED: 'truecaller_denied',
  TRUECALLER_LOGIN_SUCCESSFUL: 'login_successful_truecaller',
  TRUECALLER_SIGNUP_SUCCESSFUL: 'signup_successful_truecaller'
}

const INTERACTIVE_TUTORIAL_EVENTS = {
  INTERACTIVE_TUTORIAL_STARTED: 'tutorial_started',
  INTERACTIVE_TUTORIAL_CLOSED: 'tutorial_closed',
  INTERACTIVE_TUTORIAL_SKIP_CLICKED: 'tutorial_skip_clicked',
  INTERACTIVE_TUTORIAL_SKIP_CANCELLED: 'tutorial_skip_cancelled',
  INTERACTIVE_TUTORIAL_SKIP_COMPLETED: 'tutorial_skip_completed',
  INTERACTIVE_TUTORIAL_COMPLETED: 'tutorial_completed',
  INTERACTIVE_TUTORIAL_PRACTICE_CLICKED: 'tutorial_practice_clicked',
  INTERACTIVE_TUTORIAL_BANNER_CLICKED: 'tutorial_banner_clicked',
  INTERACTIVE_TUTORIAL_POKER_LEVEL_SELECTED: 'tutorial_poker_level_selected',
  INTERACTIVE_TUTORIAL_LANGUAGE_CHANGED: 'tutorial_lang_changed',
  INTERACTIVE_TUTORIAL_CONTINUE_SECOND_HAND: 'tutorial_continue_second_hand',
  INTERACTIVE_TUTORIAL_VIDEO_VIEWED: 'tutorial_video_viewed',
  INTERACTIVE_TUTORIAL_SCREEN_VIEW: 'tutorial_screen_view',
  INTERACTIVE_TUTORIAL_PRACTICE_MODAL_CLOSED: 'tutorial_practice_modal_closed'
}

const PERSONALISED_TARGET_EVENTS = {
  TARGET_HOME_TILE_CLICKED: 'target_home_tile_clicked',
  COIN_LEDGER_CLICKED: 'coin_ledger_clicked',
  CLAIM_MILESTONE_CLICKED: 'claim_milestone_clicked',
  ELIGIBILITY_CRITERIA_CLICKED: 'eligibility_criteria_clicked',
  TARGET_MILESTONE_CLAIM_CANCEL_CLICKED: 'milestone_claim_cancel_clicked',
  TARGET_MILESTONE_CLAIM_CONFIRM_CLICKED: 'milestone_claim_confirm_clicked',
  CHECK_COINS_EARNED_CLICKED: 'check_coins_earned_clicked',
  SHOW_TOTAL_WINNINGS_CLICKED: 'show_total_winnings_clicked',
  TICKET_WINNINGS_CLICKED: 'ticket_winnings_clicked',
  TARGET_TILE_CLICKED: 'target_tile_clicked',
  VIEW_ALL_CLAIMS_CLICKED: 'view_all_claims_clicked',
  TICKET_CLAIMS_CLICKED: 'ticket_claims_clicked',
  VIEW_EXPIRED_TARGETS_CLICKED: 'view_expired_targets_clicked',
  EXPIRED_TARGET_TILE_CLICKED: 'expired_target_tile_clicked',
  MILESTONE_ACHIEVED_POPUP_SHOWN: 'milestone_achieved_pop_up_shown',
  MILESTONE_POP_UP_CLAIM_CLICKED: 'milestone_pop_up_claim_clicked'
}

const PERSONALISED_TARGET_EVENTS_V2 = {
  PT_HOME_SCREEN_NUDGE_APPEARED: 'pt_home_screen_nudge_appeared',
  PT_HOME_SCREEN_NUDGE_CLICKED: 'pt_home_screen_nudge_clicked',
  PT_REWARD_LISTING_QUESTION_MARK_CLICKED: 'pt_reward_listing_question_mark_clicked',
  PT_REWARD_LISTING_BUTTONS_CLICKED: 'pt_reward_listing_buttons_clicked',
  PT_REWARD_LISTING_INFO_CLICKED: 'pt_reward_listing_info_clicked',
  PT_PLAY_NOW_REWARDS_CLICKED: 'pt_play_now_rewards_clicked',
  PT_CLAIM_BUTTON_CLICKED: 'pt_claim_button_clicked',
  PT_SHORT_ON_COINS_CLICKED: 'pt_short_on_coins_clicked',
  PT_GAME_TABLE_NUDGE_CLICKED: 'pt_game_table_nudge_clicked',
  PT_GAME_TABLE_NUDGE_APPEARED: 'pt_game_table_nudge_appeared',
  PT_LISTING_QUESTION_MARK_CLICKED: 'pt_listing_question_mark_clicked',
  PT_LISTING_CARD_CLICKED: 'pt_listing_card_clicked',
  PT_LISTING_TAB_CLICKED: 'pt_listing_tab_clicked',
  PT_WITHDRAW_STREAK_BREAK_POPUP_CLICKED: 'pt_withdraw_streak_break_popup_clicked'
}

const HAND_REPLAYER_EVENTS = {
  REPLAY_HAND_HISTORY_CLICK: 'replay_hand_history_click',
  HAND_HISTORY_CLOSED: 'hand_history_closed',
  HAND_HISTORY_BETTING_ROUND_BUTTON_CLICK: 'hand_history_betting_round_button_click',
  HAND_NAVIGATION_CLICKED: 'hand_navigation_clicked',
  MY_PROFILE_HAND_HISTORY_CLICK: 'my_profile_hand_history_click',
  MY_PROFILE_HAND_HISTORY_FILTER_APPLIED: 'my_profile_hand_history_filter_applied',
  MY_PROFILE_HAND_HISTORY_HAND_SESSION_CLICKED: 'my_profile_hand_history_hand_session_clicked',
  HAND_SESSION_TABS_CLICKED: 'hand_session_tabs_clicked',
  HAND_HISTORY_SESSION_HAND_CLICKED: 'hand_history_session_hand_clicked',
  HAND_HISTORY_HAND_SESSION_REPLAYER_CLICKED: 'hand_history_hand_session_replayer_clicked',
  HAND_HISTORY_SESSION_HAND_ID_REPLAYER_CLICKED: 'hand_history_session_hand_id_replayer_clicked'
}

const MISSIONS_EVENTS = {
  MILESTONE_BUTTON_CLICKED: 'milestone_button_clicked',
  MILESTONE_SCREEN_CLOSE: 'milestone_screen_close',
  GAME_TABLE_MILESTONE_BUTTON_CLICKED: 'game_table_milestone_button_clicked',
  GAME_TABLE_MILESTONE_COMPLETED: 'game_table_milestone_completed',
  MISSIONS_FAQ_CLICKED: 'Missions_FAQ_clicked'
}

const DEV_EVENTS = {
  REFRESH_MISSIONS_ON_RECONNECTION: 'refresh_missions_on_network_reconnect'
}

const CASHIER_MAIN_EVENTS = {
  GST_ON_DEPOSIT_CLICKED: 'GST_ON_DEPOSIT_CLICKED',
  DEPOSIT_REQUEST_CLICK: 'DEPOSIT_REQUEST_CLICK',
  SHIELD_BUTTON_CLICKED: 'SHIELD_BUTTON_CLICKED',
  KYC_LIMIT_EXCEEDED: 'KYC_LIMIT_EXCEEDED'
}

const BAD_BEAT_COUNTER_EVENTS = {
  BAD_BEAT_HOME_BANNER_CLICKED: 'home_page_badbeat_banner_clicked',
  BAD_BEAT_POPUP_CLICKED: 'bad_beat_popup_clicked',
  BAD_BEAT_QUESTION_ICON_CLICKED: 'bad_beat_question_mark_clicked',
  BAD_BEAT_INFO_ICON_CLICKED: 'bad_beat_info_button_clicked',
  BAD_BEAT_FAQ_CLICKED: 'bad_beat_faq_clicked',
  MY_BAD_BEATS_CLICKED: 'my_bad_beats_clicked'
}

const SPLASH_THE_POT_EVENTS = {
  STP_ICON_CLICKED: 'stp_icon_clicked',
  STP_WHAT_IS_SPLASH_CLICKED: 'stp_what_is_splash_clicked',
  STP_VIEW_ALL_CLICKED: 'stp_view_all_clicked',
  STP_WINNER_POP_CLICKED: 'stp_winner_pop_clicked',
  STP_TABS_CLICKED: 'stp_tabs_clicked',
  STP_GAME_FILTER_CLICKED: 'stp_game_filter_clicked',
  STP_REPLAYER_CLICKED: 'stp_replayer_clicked',
  STP_FAQ_CLICKED: 'stp_faq_clicked',
  STP_OTHER_TABLE_NUDGE_CLICK: 'stp_other_table_nudge_click',
  STP_WINNERS_CLICKED: 'splash_winners_clicked'
}

const GAME_CAREER_EVENTS = {
  SKILL_CARD_DOWNLOAD: 'skill_score_download_clicked',
  SKILL_CARD_SHARE: 'skill_score_shared',
  MY_CAREER_TABS_CLICKED: 'my_career_tabs_clicked',
  SKILL_SCORE_FLIP_CLICKED: 'skill_score_flip_clicked',
  SKILL_SCORE_COMPARISON_CLICKED: 'skill_score_comparison_clicked',
  SKILL_SCORE_BOARD_CLICKED: 'skill_score_board_clicked',
  SKILL_SCORE_INFO_CLICKED: 'skill_score_info_button_clicked',
  SKILL_SCORE_SEARCH: 'skill_score_search',
  MY_CAREER_NPS_TABS_CLICKED: 'my_career_nps_tab_clicked',
  MY_CAREER_NPS_VISIT_TOURNAMENT_CLICKED: 'my_career_nps_visit_tournament_clicked'
}

const RESPONSIBLE_GAMING_EVENTS = {
  RG_SECTION_CLICKED: 'rg_section_clicked',
  RG_DEPOSIT_LIMIT_CLICKED: 'rg_deposit_limit_clicked',
  RG_KYC_COMPLETE_CLICKED: 'rg_kyc_complete_clicked',
  RG_CASH_TABLE_LIMIT_CLICKED: 'rg_cash_table_limit_clicked',
  RG_POKER_BREAK_CLICKED: 'rg_poker_break_clicked',
  RG_GET_HELP_CLICKED: 'rg_get_help_clicked',
  RG_LEARN_CLICKED: 'rg_learn_clicked',
  RG_DEPOSIT_LIMIT_PROCEED_CLICKED: 'rg_deposit_limit_proceed_clicked',
  RG_CASH_GAME_LIMIT_PROCEED_CLICKED: 'rg_cash_game_limit_proceed_clicked',
  RG_DEPOSIT_LIMIT_DECLARATION_SUBMITED: 'rg_deposit_limit_declaration_submited',
  RG_OFC_GAME_LIMIT_PROCEED_CLICKED: 'rg_ofc_game_limit_proceed_clicked',
  RG_GET_HELP_REQUEST_RAISED: 'rg_get_help_request_raised',
  RG_TERMS_CONDITION_CLICKED: 'rg_terms_condition_clicked',
  RG_OTP_INITIATED: 'rg_otp_initiated',
  RG_OTP_SUBMITTED: 'rg_otp_submitted',
  RG_OTP_CANCELLED: 'rg_otp_cancelled',
  RG_HEADER_INFO_ICON_CLICKED: 'rg_header_info_icon_clicked',
  RG_DEPOSIT_LIMIT_TAB_CLICKED: 'rg_deposit_limit_tab_clicked',
  RG_DEPOSIT_LIMIT_EDIT_CLICKED: 'rg_deposit_limit_edit_clicked',
  RG_DAILY_DEPOSIT_LIMIT_INFO_CLICKED: 'rg_daily_deposit_limit_info_clicked',
  BLOCKED_USERS_HELP_CLICKED: 'blocked_users_help_clicked',
  RG_FAQ_CLICKED: 'rg_faq_clicked'
}

const INTERACTIVE_RUN_IT_TWICE_EVENTS = {
  IRIT_ACTION_CLICKED: 'rit_action_clicked',
  IRIT_AGREEMENT_BUTTON_CLICKED: 'rit_agreement_button_clicked',
  IRIT_SWITCH_ACTION: 'rit_switch_action'
}

const NGE_TOURNAMENT_EVENTS = {
  TOURNAMENT_TABLE_RANK_NUDGE_VIEWED: 'tour_game_table_nudge_viewed'
}

const EV_CASHOUT_EVENTS = {
  EV_CASHOUT_ACTION_CLICKED: 'ev_cashout_action_clicked',
  EV_CASHOUT_TOGGLE_CLICKED: 'ev_cashout_toggle_clicked'
}

const AIC_EVENTS = {
  AIC_INVITE_SPLASH_APPEARED: 'aic_invite_splash_appeared',
  AIC_INVITE_VIEW_BENEFITS_CLICKED: 'aic_invite_view_benefits_clicked',
  AIC_INVITE_DASHBOARD_CTA_CLICKED: 'aic_invite_dashboard_cta_clicked',
  AIC_BENEFITS_INFO_CLICKED: 'aic_benefits_info_clicked',
  AIC_WIDGET_CLICKED: 'aic_widget_clicked',
  AIC_FAQ_CLICKED: 'aic_faq_clicked',
  AIC_TNC_CLICKED: 'aic_tnc_clicked',
  AIC_DB_TOURNAMENT_CLICKED: 'aic_db_tournament_clicked',
  AIC_POWER_UP_MODAL_CLICKED: 'aic_power_up_modal_clicked',
  AIC_DB_SAVINGS_TOGGLE_CLICKED: 'aic_db_savings_toggle_clicked',
  AIC_DB_ALL_TIME_SAVINGS_CLICKED: 'aic_db_all_time_savings_clicked',
  AIC_DB_HISTORY_FILTER_CLICKED: 'aic_db_history_filter_clicked',
  AIC_DB_INVITE_SEND_CLIKED: 'aic_db_invite_send_cliked',
  AIC_DB_INVITE_STATUS: 'aic_db_invite_status',
  TABLE_HUD_AIC_INFO_CLICKED: 'table_hud_aic_info_clicked',
  TABLE_HUD_POWERUP_INFO_CLICKED: 'table_hud_powerup_info_clicked',
  GAME_MENU_POWERUP_ACTIVATE_CLICKED: 'game_menu_powerup_activate_clicked',
  GAME_TABLE_POWERUP_MODAL_CLICKED: 'game_table_powerup_modal_clicked',
  GAME_TABLE_AIC_BENEFITS_MODAL_VIEWED: 'game_table_aic_benefits_modal_viewed',
  TOURNAMENT_LOBBY_AIC_INFO_CLICKED: 'tournament_lobby_aic_info_clicked',
  TOURNAMENT_LOBBY_AIC_MODAL_JOIN_CLICKED: 'tournament_lobby_aic_modal_join_clicked',
  AIC_PLAN_BS_JOIN_CLICKED: 'aic_plan_bs_join_clicked',
  AIC_MEMBERSHIP_PAGE_JOIN_CLICKED: 'aic_membership_page_join_clicked'
}

export const TOTAL_CASHBACK_SAVINGS_EVENTS = {
  TOTAL_GIVEAWAY_WIDGET_CLICKED: 'total_giveaway_widget_clicked',
  TOTAL_GIVEAWAY_INFO_CLICKED: 'total_giveaway_info_clicked'
}

export const TRACK_EVENTS = {
  RAF_INVITE_AND_EARN: 'raf_invite_and_earn',
  RAF_MORE_OPTIONS: 'raf_more_options',
  RAF_WHATSAPP: 'raf_whatsapp',
  RAF_CODE_COPY: 'raf_code_copy',
  RG_CASH_GAME_ADJUST_LIMITS_CLICKED: 'rg_cash_game_adjust_limits_clicked',
  FANTASY_CLICK: 'fantasy_click',
  CLAIM_PRACTICE_CHIPS: 'claim_practice_chips',
  FREE_GAMES_CLICK: 'free_games_click',
  GAME_TABLE_OPEN: 'game_table_open',
  ADD_CASH_FAILED: 'add_cash_failed',
  ADD_CASH_PENDING: 'add_cash_pending',
  ADD_CASH_SUCCESS: 'add_cash_success',
  TOURNAMENT_JOINED: 'tournament_joined',
  FREE_CASH_GAME_JOINED: 'free_cash_game_joined',
  FREE_TOURNAMENT_JOINED: 'free_tournament_joined',
  CASH_GAME_SEAT_TAKEN: 'cash_game_seat_taken',
  TOURNAMENT_SEAT_TAKEN: 'tournament_seat_taken',
  FREE_CASH_GAME_SEAT_TAKEN: 'free_cash_game_seat_taken',
  RAF_SCREEN_OPEN: 'raf_screen_open',
  REGISTRATION: 'registration',
  BAAZI_FAIR_PLAY_CLICK: 'baazi_fair_play_click',
  HOW_PLAY_POKER_CLICKED: 'how_play_poker_clicked',
  SEAT_SELECTED: 'seat_selected',
  BUYIN: 'buyin',
  TOUR_TAB_CHANGED: 'tour_tab_changed',
  POKER_BREAK: 'poker_break',
  PUSH_PERMISSION: 'push_permission',
  TOURNAMENT_PLAYER_SEARCH: 'tournament_player_search',
  TOURNAMENT_PLAYER_SEARCH_MINI_LOBBY: 'tournament_player_search_mini_lobby',
  DRAWER_OPTION_CLICKED: 'drawer_option_clicked',
  TABLE_AVATAR_CLICK: 'table_avatar_click',
  EXIT_TABLE: 'exit_table_fe',

  DRAWER_AVATAR_ICON_CLICKED: 'DRAWER_AVATAR_ICON_CLICKED',
  GAME_CHAT_TEMPLATE_ICON_CLICKED: 'GAME_CHAT_TEMPLATE_ICON_CLICKED',
  GAME_CHAT_TEMPLATE_MESSAGE_SENT: 'GAME_CHAT_TEMPLATE_MESSAGE_SENT',
  GAME_CHAT_MESSAGE_SENT: 'GAME_CHAT_MESSAGE_SENT',
  GAME_CHAT_TEMPLATE_MESSAGES_EXPAND: 'game_chat_template_messages_expand',
  GAME_CHAT_TEMPLATE_MESSAGES_COLLAPSE: 'game_chat_template_messages_collapse',
  ACTIVE_TABLE_BADGE_CLICKED: 'ACTIVE_TABLE_BADGE_CLICKED',
  CASH_STAKE_SELECTED: 'CASH_STAKE_SELECTED',
  SUPER_HOLDEM_STAKE_SELECTED: 'CASH_STAKE_SELECTED',
  AOF_STAKE_SELECTED: 'AOF_STAKE_SELECTED',
  FAST_STAKE_SELECTED: 'FAST_STAKE_SELECTED',
  PRACTICE_STAKE_SELECTED: 'PRACTICE_STAKE_SELECTED',
  BOMB_POT_STAKE_SELECTED: 'BOMB_POT_STAKE_SELECTED',
  CASH_LISTING_PRACTICE_STAKE_SELECTED: 'CASH_LISTING_PRACTICE_STAKE_SELECTED',
  CASH_TABLE_SELECTED: 'CASH_TABLE_SELECTED',
  OFC_GROUP_SELECTED: 'OFC_GROUP_SELECTED',
  OFC_PRACTICE_GROUP_SELECTED: 'OFC_PRACTICE_GROUP_SELECTED',
  OFC_TABLE_SELECTED: 'OFC_TABLE_SELECTED',
  CASH_FILTER_APPLIED: 'CASH_FILTER_APPLIED',
  OFC_FILTER_APPLIED: 'OFC_FILTER_APPLIED',
  ALLIN_OR_FOLD_FILTER_APPLIED: 'ALLIN_OR_FOLD_FILTER_APPLIED',
  BOMB_POT_FILTER_APPLIED: 'BOMB_POT_FILTER_APPLIED',
  SUPER_HOLDEM_FILTER_APPLIED: 'SUPER_HOLDEM_FILTER_APPLIED',
  QUICK_JOIN_EVENT: 'quick_join_clicked',
  TOURNAMENT_SCHEDULE_CLICKED: 'TOURNAMENT_SCHEDULE_CLICKED',
  TOURNAMENT_SELECTED: 'TOURNAMENT_SELECTED',
  TOURNAMENT_FILTER_APPLIED: 'TOURNAMENT_FILTER_APPLIED',
  TOURNAMENT_FINISHED_FILTER_APPLIED: 'TOURNAMENT_FINISHED_FILTER_APPLIED',
  SNG_FILTER_APPLIED: 'SNG_FILTER_APPLIED',
  TOURNAMENT_REGISTER: 'TOURNAMENT_REGISTER',
  TOUR_REGISTER_CLICK: 'TOUR_REGISTER_CLICK',
  TOUR_UNREGISTER_CLICK: 'TOUR_UNREGISTER_CLICK',
  TOURNAMENT_UNREGISTER: 'TOURNAMENT_UNREGISTER',
  GAME_MENU_CLICKED: 'GAME_MENU_CLICKED',
  GAME_STATS_CLICKED: 'GAME_STATS_CLICKED',
  GAME_JOIN_SIMILAR_CLICKED: 'GAME_JOIN_SIMILAR_CLICKED',
  GAME_HAND_HISTORY_CLICKED: 'GAME_HAND_HISTORY_CLICKED',
  GAME_CHAT_CLICKED: 'GAME_CHAT_CLICKED',
  GAME_TOPUP_SHORTCUT_CLICKED: 'GAME_TOPUP_SHORTCUT_CLICKED',
  GAME_LEADERBOARD_SHORTCUT_CLICKED: 'GAME_LEADERBOARD_SHORTCUT_CLICKED',
  GAME_MENU_TOPUP_CLICKED: 'GAME_MENU_TOPUP_CLICKED',
  GAME_MENU_LEADERBOARD_CLICKED: 'GAME_MENU_LEADERBOARD_CLICKED',
  GAME_MENU_THEME_SETTINGS_CLICKED: 'GAME_MENU_THEME_SETTINGS_CLICKED',
  GAME_MENU_SETTINGS_CLICKED: 'GAME_MENU_SETTINGS_CLICKED',
  GAME_MENU_HOW_TO_PLAY_CLICKED: 'game_menu_how_to_play_clicked',
  GAME_THEME_APPLIED: 'GAME_THEME_APPLIED',
  GAME_EMOJI_CLICKED: 'GAME_EMOJI_CLICKED',
  GAME_THROWABLE_CLICKED: 'GAME_THROWABLE_CLICKED',
  GAME_STATE_RESTRICTION_TOAST_SHOWN: 'GAME_STATE_RESTRICTION_TOAST_SHOWN',

  CASHIER_OFFERS_MANUAL_INPUT_CLICKED: 'CASHIER_OFFERS_MANUAL_INPUT_CLICKED',
  CASHIER_OFFERS_MANUAL_INPUT_APPLIED: 'CASHIER_OFFERS_MANUAL_INPUT_APPLIED',
  MARKETING_BANNER_CLICKED: 'MARKETING_BANNER_CLICKED',
  HOME_SCREEN_ITEM_CLICKED: 'HOME_SCREEN_ITEM_CLICKED',
  CASH_FUN_BANNER_CLICKED: 'cash_fun_banner_clicked',
  RECENTLY_PLAYED_CASH_ITEM_CLICKED: 'RECENTLY_PLAYED_CASH_ITEM_CLICKED',
  HAND_STRENGTH_METER_CLICKED: 'hand_strength_meter_clicked',
  JOIN_WAIT_LIST: 'join_waitlist',
  BANNER_CLICKED: 'banner_clicked',
  HOME_NOTIFICATION_POPUP: 'notif_popup',

  SOCIAL_MEDIA_ITEM_CLICK: 'social_media__ITEM__click',
  APP_APPEARANCE_CHANGE: 'app_appearance_change',

  APP_OPEN: 'app_open',
  SIGN_UP_BUTTON_CLICK: 'sign_up_button_click',
  LOGIN_BUTTON_CLICK: 'login_button_click',
  ENTER_CODE_BUTTON_CLICK: 'enter_code_button_click',
  SIGN_UP_DETAILS_ENTERED: 'sign_up_details_entered',
  LOGIN_MOBILE_ENTERED: 'login_mobile_entered',
  LOGIN_EMAIL_DETAILS_ENTERED: 'login_email_details_entered',
  LOGIN: 'login',
  AUTO_LOGIN: 'auto_login',
  SIGNUP_SUCCESS: 'SIGNUP_SUCCESS',
  PRE_LOGIN_FAQ_CLICKED: 'PRE_LOGIN_FAQ_CLICKED',
  FORGOT_PASSWORD_CLICKED: 'FORGOT_PASSWORD_CLICKED',

  ADD_CASH_BUTTON_CLICK: 'add_cash_button_click',
  WITHDRAW_BUTTON_CLICK: 'withdraw_button_click',
  DEPOSIT_CODE_APPLIED: 'deposit_code_applied',
  DEPOSIT_CODE_SUCCESS: 'deposit_code_success',
  DEPOSIT_CODE_FAILED: 'deposit_code_failed',
  DEPOSIT_NAME_ENTERED: 'deposit_name_entered',
  PAYMENT_MODE_SELECTED: 'payment_mode_selected',
  PROCEED_TO_PAYMENT_CLICK: 'proceed_to_payment_click',
  PAYMENT_MODE_CHANGED_BUTTON_CLICK: 'payment_mode_changed_button_click',
  PAYMENT_MODE_EDIT_CLICK: 'payment_mode_edit_click',
  ADD_CASH_REQUESTED: 'add_cash_requested',
  ADD_CASH_SUCCESSFUL: 'add_cash_successful',
  WITHDRAW_AMOUNT_ENTERED: 'withdraw_amount_entered',
  WITHDRAW_POPUP_CONTINUE: 'withdraw_popup_continue',
  WITHDRAW_POPUP_CANCEL: 'withdraw_popup_cancel',
  WITHDRAW_POPUP_CLOSE: 'withdraw_popup_close',
  WITHDRAWAL_REQUESTED: 'withdrawal_requested',
  WITHDRAW_REVERT_REQUESTED: 'withdraw_revert_requested',
  WITHDRAWAL_BALANCE_BUTTON_INFO: 'withdrawal_balance_button_info',
  WITHDRAWAL_SCREEN_TABS_CLICKED: 'withdrawal_screen_tabs_clicked',
  WITHDRAWAL_ATTEMPT: 'withdrawal_attempt',
  WITHDRAWAL_MODE_SELECTED: 'withdrawal_mode_selected',
  WITHDRAWAL_STATUS_BUTTONS_CLICKED: 'withdrawal_status_buttons_clicked',
  EMAIL_ADDRESS_VERIFIED: 'email_address_verified',
  KYC_POPUP_CLICK: 'kyc_popup_click',
  KYC_ADDRESS_PROOF_SUBMITTED: 'kyc_address_proof_submitted',
  KYC_ADDRESS_PROOF_STARTED: 'kyc_address_proof_started',
  KYC_PAN_DETAILS_STARTED: 'kyc_pan_details_started',
  KYC_PAN_DETAILS_SUBMITTED: 'kyc_pan_details_submitted',
  KYC_BANK_DETAILS_STARTED: 'kyc_bank_details_started',
  KYC_BANK_DETAILS_SUBMITTED: 'kyc_bank_details_submitted',
  KYC_SUCCESSFUL: 'kyc_successful',
  SHARE: 'share',
  DEPOSIT_ATTEMPT: 'deposit_attempt',
  KYC_DOCUMENT_TYPE: 'kyc_clicked_document_type',
  KYC_DOCUMENT_SELECTED: 'kyc_document_selected',
  CALL_TO_HELP_BUTTON_CLICKED: 'call_to_help_button_clicked',
  CHAT_WITH_US_BUTTON_CLICKED: 'chat_with_us_button_clicked',

  INVITE_CODE_APPLIED_DEEPLINK: 'invite_code_applied_deeplink',
  INVITE_CODE_CLICKED_CASHIER: 'invite_code_clicked_cashier',
  INVITE_CODE_ENTERED_CASHIER: 'invite_code_entered_cashier',
  INVITE_CODE_APPLIED_CASHIER: 'invite_code_applied_cashier',
  INVITE_CODE_INVALID_CASHIER: 'invite_code_invalid_cashier',

  OTP_SENT: 'otp_sent',
  OTP_VERIFICATION_UNSUCCESSFUL: 'otp_verification_unsuccessful',
  OTP_VERIFICATION_SUCCESSFUL: 'otp_verification_successful',

  // POKER FREE EVENTS
  POKER_FREE_VIP_CLICKED: 'VIP_banner_clicked',
  POKER_FREE_WITHDRAW_CLICKED: 'WITHDRAW_clicked',

  // APP OPEN SCRIPT
  TVC_CAMPAIGN: 'tvc_campaign',

  // Clevertap Events
  JOIN_CASH_TABLE_SUCCESS: 'join_cash_table_success',
  TOURNAMENT_REGISTRATION_SUCCESS: 'tournament_registration_sucess',

  // Video Player Events
  HOME_VIDEO_MAXIMIZE_CLICKED: 'home_video_maximize_clicked',
  HOME_VIDEO_MINIMIZE_CLICKED: 'home_video_minimize_clicked',
  HOME_VIDEO_CLOSE_CLICKED: 'home_video_close_clicked',
  FLOATING_VIDEO_MAXIMIZE_CLICKED: 'floating_video_maximize_clicked',
  FLOATING_VIDEO_MINIMIZE_CLICKED: 'floating_video_minimize_clicked',
  FLOATING_VIDEO_CLOSE_CLICKED: 'floating_video_close_clicked',
  VIDEO_VIEWED: 'video_viewed',

  POKER_TABLE_SCREEN_NAME: 'PokerTable',
  CAMPAIGN_DETAILS: 'campaign_details',

  // Rabbit Card Events
  RABBIT_CARD_CLICKED: 'rabbit_clicked',
  RABBIT_BUTTON_CLICKED: 'rabbit_button_clicked',

  // Time Bank Events
  AVAIL_TIMEBANK_CLICKED: 'avail_timebank_clicked',

  LEADERBOARD_TILE_CLICKED: 'leaderboard_tile_clicked',
  SNG_COMPACT_LIST_TOURNEY_CLICKED: 'sng_compact_list_tourney_clicked',
  SNG_COMPACT_LIST_VIEW_ALL_CLICKED: 'sng_compact_list_view_all_clicked',
  MY_TOURNEY_COMPACT_LIST_TOURNEY_CLICKED: 'my_tourney_compact_list_tourney_clicked',
  MY_TOURNEY_COMPACT_LIST_VIEW_ALL_CLICKED: 'my_tourney_compact_list_view_all_clicked',
  MY_SNG_COMPACT_LIST_TOURNEY_CLICKED: 'my_sng_compact_list_tourney_clicked',
  MY_SNG_COMPACT_LIST_VIEW_ALL_CLICKED: 'my_sng_compact_list_view_all_clicked',
  FLASH_COMPACT_LIST_ITEM_CLICKED: 'flash_compact_list_item_clicked',
  BEGINNER_COMPACT_LIST_ITEM_CLICKED: 'beginner_compact_list_item_clicked',
  APP_LANGUAGE_CHANGED: 'app_language_changed',

  SCREEN_VIEWED: 'SCREEN_VIEWED',

  // Poker school events
  POKERSCHOOL_MSITE_CLICKED: 'pokerschool_msite_clicked',
  POKERSCHOOL_MSITE_VIDEO_CLICKED: 'pokerschool_msite_video_clicked',
  POKERSCHOOL_MSITE_VIDEO_PLAYED: 'pokerschool_msite_video_played',

  // New Home screen events
  CHAT_WITH_US_SUPPORT_BUTTON_CLICKED: 'chat_with_us_support_button_clicked',
  POKERSCHOOL_VIDEO_LANGUAGE_CHANGED: 'pokerschool_video_language_changed',
  FAQ_CLICKED: 'faq_clicked',
  GAME_QUESTIONMARK_CLICKED: 'game_questionmark_clicked',
  DEPOSIT_CODE_BANNER_CLICKED: 'deposit_code_banner_clicked',
  UPDATE_YOUR_KYC_BANNER_CLICKED: 'update_your_kyc_banner_clicked',

  // nps event
  NPS_SCHEDULE_BUTTON_CLICK: 'nps_schedule_button_click',
  NPS_LEADERBOARD_CLICK: 'nps_leaderboard_click',
  NPS_REG_NOW_CLICK: 'nps_reg_now_click',
  NPS_SCREEN_TERMS_CONDITION_CLICKED: 'nps_during_screen_terms_condition_clicked',
  NPS_SCREEN_BANNER_CLICKED: 'nps_during_screen_banner_clicked',
  NPS_SCREEN_VIDEO_CLICKED: 'nps_during_screen_video_clcked',
  NPS_SCREEN_STORIES_CLICKED: 'nps_screen_stories_clicked',
  NPS_PLAYER_STORIES_VIDEO_CLICKED: 'nps_player_stories_video_clicked',
  NPS_DURING_CTA_CLICKED: 'nps_during_cta_clicked',
  NPS_DURING_FLOATER_BUTTON_CLICKED: 'nps_during_floater_button_clicked',

  // NPS Winners Events
  NPS_WINNER_CALENDER_CLICKED: 'nps_winner_calendar_clicked',
  NPS_WINNER_USER_CLICKED: 'nps_winner_user_clicked',
  NPS_WINNER_FT_CLICKED: 'nps_winner_ft_clicked',

  // TCOC Events
  TCOC_HOMESCREEN_ITEM_CLICKED: 'tcoc_homescreen_item_clicked',
  TCOC_TOURNAMENT_CLICKED: 'tcoc_tournament_clicked',
  TCOC_SEAT_TABS_CLICKED: 'tcoc_seat_tabs_clicked',

  // New Deposit Flow Events
  CASHIER_TAB_CLICK: 'cashier_tab_click',
  HOME_HEADER_ADD_CASH_BUTTON_CLICK: 'home_header_add_cash_button_click',
  PLAY_CASH_GAMES_CLICK: 'play_cash_games_click',
  RECENTLY_PLAYED_CLICK: 'recently_played_click',
  TOURNAMENT_CLICK: 'tournament_click',
  TRY_ANOTHER_PAYMENT_METHOD_CLICK: 'try_another_payment_method_click',
  CLICK_CHAT_SUPPORT: 'click_chat_support',
  NET_BANKING_VIEW_ALL_CLICKED: 'net_banking_view_all_clicked',
  UPI_VIEW_ALL_CLICKED: 'upi_view_all_clicked',
  WALLETS_VIEW_ALL_CLICKED: 'wallets_view_all_clicked',
  PAYMENT_STATUS_SCREEN_MINIMIZED: 'payment_status_screen_minimized',
  HOME_PAYMENT_PROCESSING_CLOSED_CLICK: 'home_payment_processing_closed_click',
  HOME_PAYMENT_RETRY_CLICK: 'home_payment_retry_click',
  HOME_PAYMENT_RETRY_CLOSE_CLICK: 'home_payment_retry_close_click',
  PRE_KYC_LIMIT_EXCEEDED_POPUP: 'pre_kyc_limit_exceeded_popup',

  // Leaderboard Events
  LEADERBOARD_BUTTON_CLICKED: 'leaderboards_button_clicked',
  LEADERBOARD_HOME_CLICKED: 'leaderboards_home_clicked',
  LEADERBOARD_DASHBOARD_CLICKED: 'leaderboards_dashboard_clicked',
  LEADERBOARD_CASH_DASHBOARD_CLICKED: 'cash_leaderboards_dashboard_clicked',
  LEADERBOARD_TOURNAMENT_DASHBOARD_CLICKED: 'tour_leaderboards_dashboard_clicked',
  LEADERBOARD_FAQ_CLICKED: 'leaderboard_faq_clicked',
  CASH_LEADERBOARDS_PLO_CLICKED: 'cash_leaderboards_plo_clicked',
  CASH_LEADERBOARDS_HOLDEM_CLICKED: 'cash_leaderboards_holdem_clicked',
  ACTIVE_LEADERBOARD_CLICKED: 'active_leaderboard_clicked',
  UPCOMING_LEADERBOARD_VIEW_ALL_CLICKED: 'upcoming_leaderboard_view_all_clicked',
  RECENTLY_PLAYED_LEADERBOARD_CLICKED: 'recently_played_leaderboard_clicked',
  UPCOMING_LEADERBOARD_CLICKED: 'upcoming_leaderboard_clicked',
  MY_LEADERBOARDS_ITEMS_CLICKED: 'my_leaderboards_items_clicked',
  LEADERBOARD_STAKES_CLICKED: 'leaderboard_stakes_clicked',
  MY_LEADERBOARD_WITHDRAW_WINNINGS_CLICKED: 'my_lb_winnings_withdraw_clicked',
  LEADERBOARD_CASH_CLICKED: 'cash_games_leaderboard_button_clicked',
  LEADERBOARD_FILTER_APPLIED: 'leaderboard_filter_applied',
  LB_LOBBY_CLICKED: 'lb_lobby_clicked',
  LB_DETAILS_CLICKED: 'lb_details_clicked',
  LEADERBOARD_RANK_CHANGE: 'lb_rank_delta',
  LEADERBOARD_NUDGE_VIEWED: 'lb_icon_nudge_viewed',
  LEADERBOARD_TABLE_NUDGE_VIEWED: 'lb_game_table_nudge_viewed',
  LEADERBOARD_ITM_SHOW: 'lb_itm_shown',

  // PokerTable events
  NOTES_ADDED: 'notes_added',
  NOTES_POP_UP_CLOSED: 'notes_pop_up_closed',
  NOTES_POP_UP_CANCELLED: 'notes_pop_up_cancelled',
  COLOR_TAGGED: 'color_tagged',
  SUPER_HOLDEM_INFO_BUTTON: 'super_holdem_info_button',
  AOF_INFO_BUTTON: 'aof_info_button',
  STRADDLE_EVENT: 'straddle_clicked',
  FIND_ME_A_SEAT_EVENT: 'find_me_a_seat_clicked',
  TABLE_DISCONNECTED: 'table_disconnected',
  TABLE_POKERSHOTS_CLICKED: 'table_pokershots_clicked',

  // my career
  UNDERSTAND_STATS_CLICKED: 'understand_stats_clicked',

  // Buy-In Preferences events
  DEFAULT_BUYIN_TOGGLE: 'default_buyin_toggle',
  DEFAULT_BUYIN_INFO: 'default_buyin_info',
  DEFAULT_BUYIN_SLIDER_POSITION: 'default_buyin_slider_position',
  AUTO_TOPUP_TOGGLE: 'auto_topup_toggle',
  AUTO_TOPUP_INFO: 'auto_topup_info',
  AUTO_TOPUP_SLIDERS_POSITION: 'auto_topup_sliders_position',
  BUYIN_MODAL_BUTTON_CLICK: 'buyin_modal_button_click',
  AUTO_TOPUP_BUTTON_CLICK: 'auto_topup_button_click',
  // Gst Flow Events
  SEE_HOW_IT_IS_CALCULATED_DEPOSIT: 'see_how_it_is_calculated_deposit',
  DOWNLOAD_INVOICE: 'download_invoice',
  DEPOSIT_LIKE_BUTTON_CLICKED: 'deposit_like_button_clicked',

  // poker tv
  VIDEO_CATEGORY_CLICKED: 'video_category_clicked', //depricated
  SHORTS_CATEGORY_CLICKED: 'shorts_category_clicked', //depricated
  CATEGORY_SECTION_CLICKED: 'category_section_clicked', //depricated section clicked

  VIEW_ALL: 'view_all',
  TAB_CHANGED: 'tab_changed',
  LANG_CHANGED_POKER_TV: 'lang_changed_poker_tv',
  VIDEO_SHARED: 'video_shared',
  VIDEO_REWATCH: 'video_rewatch',
  SHORTS_SHARED: 'shorts_shared',
  SHORTS_VIEWED: 'shorts_viewed',
  WATCH_TIME_ENDED: 'watch_time_ended',
  // additional events of revamp
  SERIES_DROPDOWN_CLICKED: 'series_dropdown_clicked',
  PLAYER_CLICKED: 'player_clicked',
  CATEGORY_CLICKED: 'category_clicked',
  TAG_CLICKED: 'tag_clicked',
  HASHTAGS_CLICKED: 'hashtags_clicked',
  CATEGORY_SHARED: 'category_shared',
  PLAYER_SHARED: 'player_shared',
  TAG_SHARED: 'tag_shared',
  TOP_VIDEO_PLAY_ACTION: 'top_video_play_action',
  SERIES_FILTER_APPLIED: 'series_filter_applied',
  POKER_TV_HOME_SCREEN_ITEM_CLICKED: 'poker_tv_home_screen_item_clicked',

  POKER_TV_SEARCH_CLICKED: 'poker_tv_search_clicked',
  POKER_TV_SEARCH_SCREEN_CLICKED: 'poker_tv_search_screen_clicked',
  POKER_TV_SEARCH: 'poker_tv_search',
  POKER_TV_NO_RESULT_FOUND: 'poker_tv_no_result_found',
  POKER_TV_SUGGESTION_CLICKED: 'poker_tv_suggestion_clicked',
  FIRE_BUTTON_CLICKED: 'fire_button_clicked',
  POKER_TV_FEEDBACK_POPUP_VIEWED: 'poker_tv_feedback_popup_viewed',
  LIKE_BUTTON_CLICKED: 'like_button_clicked',

  //poker tv feedback events
  POKER_TV_FEEDBACK_CLICKED: 'poker_tv_feedback_clicked',
  POKER_TV_NEGATIVE_FEEDBACK_CLICKED: 'poker_tv_negative_feedback_clicked',

  LEARN_VIDEO_FEEDBACK: 'learn_video_feedback',
  NO_SEARCH_FEEDBACK: 'no_search_feedback',

  // Winner-Popups events
  WINNER_HAND_STRENGTH_POPUP: 'winner_hand_strength_popup',
  WINNER_BIG_POT_POPUP: 'winner_big_pot_popup',
  WINNER_POP_UP_TOURNAMENT: 'winner_pop_up_tournament',
  WINNER_POP_UP_TOURNAMENT_BOUNTY: 'winner_pop_up_tournament_bounty',
  WINNER_POP_UP_FREEROLL: 'winner_pop_up_freeroll',
  WINNER_POP_UP_SNG: 'winner_pop_up_sng',

  // Hyperverge kyc event
  KYC_INTRO_SCREEN_VIEWED: 'KYC_INTRO_SCREEN_VIEWED',
  KYC_STARTED: 'kyc_started',
  KYC_SHIELD_CLICKED: 'kyc_shield_clicked',
  KYC_EMAIL_CTA_CLICKED: 'kyc_email_cta_clicked',
  KYC_EMAIL_OTP_SUBMITTED: 'kyc_email_otp_submitted',
  KYC_EMAIL_RESEND_OTP: 'kyc_email_resend_otp',
  KYC_EMAIL_EDIT_CLICKED: 'kyc_email_edit_clicked',
  KYC_EMAIL_SUCCESS_BUTTON_CLICKED: 'kyc_email_success_button_clicked',
  KYC_EXIT_INITAITED: 'kyc_exit_initaited',
  KYC_EXIT_STATUS: 'kyc_exit_status',
  KYC_DIGILOCKER_INITIATED: 'kyc_digilocker_initiated',
  KYC_DIGILOCKER_ERROR_BS_CLICKED: 'kyc_digilocker_error_bs_clicked',
  KYC_MANUAL_DOC_CLICKED: 'kyc_manual_doc_clicked',
  KYC_PAN_FETCH_INITIATED: 'kyc_pan_fetch_initiated',
  KYC_SELFIE_CLICKED: 'kyc_selfie_clicked',
  KYC_SUCCESS_SCREEN_CTA_CLICKED: 'kyc_success_screen_cta_clicked',
  KYC_PLAY_CASH_GAME_CLICKED: 'kyc_play_cash_game_clicked',
  KYC_GIVE_CONSENT_CLICKED: 'kyc_give_consent_clicked',
  KYC_ALTERNATIVE_STATE_SELECTED: 'kyc_alternative_state_selected',
  KYC_CONSENT_CHECKBOX_CHECKED: 'kyc_consent_checkbox_checked',
  KYC_CONSENT_CONFIRM_CLICKED: 'kyc_consent_confirm_clicked',
  KYC_UPLOAD_ALT_DOC_CLICKED: 'kyc_upload_alt_doc_clicked',
  KYC_DOCUMENT_SELECTED_NEW: 'kyc_document_selected',
  KYC_ALT_UPLOAD_BUTTON_CLICKED: 'kyc_alt_upload_button_clicked',
  KYC_UPLOAD_BUTTON_AGAIN_CLICKED: 'kyc_upload_button_again_clicked',
  KYC_DOWNLOAD_SAMPLE_CLICKED: 'kyc_download_sample_clicked',
  KYC_ALT_DOC_CONFIRMED_CLICKED: 'kyc_alt_doc_confirmed_clicked',
  KYC_REKYC_UPDATE_CLICKED: 'kyc_rekyc_update_clicked',
  WITHDRAW_FTW_LINK_CLICKED: 'withdrawal_link_bank_clicked',

  FILTER_APPLIED: 'filter_applied',
  DEPOSIT_CARD_CLICKED: 'deposit_card_clicked',
  WITHDRAWAL_CARD_CLICKED: 'withdrawal_card_clicked',
  LEADERBOARD_CARD_CLICKED: 'leaderboard_card_clicked',
  REWARD_CARD_CLICKED: 'reward_card_clicked',
  REPORT_ISSUE: 'report_issue',
  TRANSACTION_REPEAT_CLICKED: 'transaction_repeat_clicked',
  REF_COPIED: 'ref_copied',
  TRANSACTION_REPEAT_POPUP_CLICKED: 'transaction_repeat_popup_clicked',
  TOURNAMENT_TICKET_CLICKED: 'tournament_ticket_clicked',
  TOURNAMENT_TICKET_POPUP_CLICKED: 'tournament_ticket_popup_clicked',
  // TRANSACTION_FAILED_RETRY_CLICKED: 'transaction_failed_retry_clicked',
  VIEW_TDS_CLICKED: 'view_tds_clicked',
  STATEMENT_DOWNLOAD_CLICKED: 'statement_download_clicked',
  WITHDRAWAL_REVERT_CLICKED: 'withdrawal_revert_clicked',
  GAME_TRANSACTION_MORE_CLICKED: 'game_transaction_more_clicked',
  GAME_TRANSACTION_HAND_HISTORY_CLICKED: 'game_transaction_hand_history_clicked',
  VIEW_TARGET_CLICKED: 'view_target_clicked',
  // facebook picture
  FB_PIC_INITIATED: 'fb_pic_initiated',
  AVATAR_CHANGED: 'avatar_changed',
  // Report issue
  REPORT_ISSUE_SUBMIT_CLICKED: 'report_issue_submit_clicked',
  REPORT_ISSUE_SUBMITTED: 'report_issue_submitted',
  REPORT_ISSUE_CLICKED: 'report_issue_clicked',
  // Dialog Events
  BOTTOM_SHEET_DIALOG_FOOTER_BUTTON_PRESS: 'bottom_sheet_dialog_footer_button_press',
  SNACKBAR_FOOTER_BUTTON_PRESS: 'snackbar_footer_button_press',
  // App Inbox
  APP_INBOX_CLICKED: 'app_inbox_clicked',

  OUTAGE_NUDGE_CLICKED: 'outage_nudge_clicked',
  OUTAGE_NUDGE_CLOSED: 'outage_nudge_closed',
  OUTAGE_NUDGE_VIEWED: 'outage_nudge_viewed',

  // OFC Rewards
  OFC_DAILYMISSIONS_CLICKED: 'ofc_dailymissions_clicked',
  OFCM_STAKES_CLICKED: 'ofcm_stakes_clicked',
  OFCM_LIFETIME_CB_CLICKED: 'ofcm_lifetime_cb_clicked',
  OFCM_BS_UNDERSTOOD_CLICKED: 'ofcm_bs_understood_clicked',
  OFCM_TAB_CLICKED: 'ofcm_tab_clicked',
  OFCM_STARTPLAYING_CLICKED: 'ofcm_startplaying_clicked',
  OFCM_COINSBAL_CLICKED: 'ofcm_coinsbal_clicked',
  OFCM_ELIGIBLESTAKES_CLICKED: 'ofcm_eligiblestakes_clicked',
  OFCM_ELIGIBLESTAKES_BS_CLICKED: 'ofcm_eligiblestakes_bs_clicked',
  OFCM_LOCKED_CARD_CLICKED: 'ofcm_locked_card_clicked',
  OFCM_LOCKED_BS_BUTTON_CLICKED: 'ofcm_locked_bs_button_clicked',
  OFCM_REDEEM_CLICKED: 'ofcm_redeem_clicked',
  OFCM_REDEEM_BS_BUTTON_CLICKED: 'ofcm_redeem_bs_button_clicked',
  OFCM_CONGRATS_CONTINUE_CLICKED: 'ofcm_congrats_continue_clicked',
  OFCM_FAQS_CLICKED: 'ofcm_faqs_clicked',
  OFCM_HOMESCRN_BS_VIEW_CLICKED: 'ofcm_homescrn_bs_view_clicked',
  TABLE_OFP_REWARDS_CLICKED: 'table_ofp_rewards_clicked',
  TABLE_OFP_REWARDS_NUDGE_TRIGGERED: 'table_ofp_rewards_nudge_triggered',

  APP_STORE_REVIEW_SELECTED: 'app_store_review_selected',
  APP_STORE_GIVE_FEEDBACK_SELECTED: 'app_store_give_feedback_selected',

  TRANSFER_WINNINGS_CLICKED: 'transfer_winnings_clicked',
  TRANSFER_WINNINGS_RAISE_BAR: 'transfer_winnings_raise_bar',
  TRANSFER_WINNINGS_ENABLE: 'transfer_winnings_enable',

  REMOVE_CHIPS_RAISE_BAR: 'remove_chips_raise_bar',

  //RAF 2.0
  RAF_PRIVATE_TABLE_BANNER_CLICKED: 'raf_private_table_banner_clicked',
  RAF_LANG_CHANGED: 'raf_lang_changed',
  RAF_PLAY_NOW_BUTTON_CLICKED: 'raf_play_now_button_clicked',
  RAF_TOTAL_EARNINGS_CLICKED: 'raf_total_earnings_clicked',
  RAF_REMIND_BUTTON: 'raf_remind_button',
  RAF_QUESTIONS_MARK_CLICKED: 'raf_questions_mark_clicked',
  RAF_FAQ_CLICKED: 'raf_faq_clicked',
  RAF_BOTTOM_SHEET_CLICKED_REFREE: 'raf_bottom_sheet_clicked_refree',
  RAF_BOTTOM_SHEET_CLICKED_REFERRER: 'raf_bottom_sheet_clicked_referrer',
  RAF_REFERER_TAB_CLICKED: 'raf_referer_tab_clicked',
  RAF_BLOCKED_SCREEN: 'raf_blocked_screen',
  RAF_CONTACTS_PERMISSION_STATUS: 'raf_contacts_permission_status',

  // IPM Tournament Winners
  IPM_BOTTOM_SHEET_CLICKED: 'ipm_winners_bottom_sheet_clicked',
  IPM_WINNER_CARD_CLICKED: 'ipm_winner_card_clicked',
  IPM_WINNER_CARD_SWIPED: 'ipm_winner_swipe',
  IPM_VIEW_ALL_EVENTS_CLICKED: 'ipm_view_all_events_clicked',
  IPM_ALL_EVENTS_TOURNAMENT_CLICKED: 'ipm_all_events_tournament_clicked',

  // WPT Tournament Winners
  WPT_BOTTOM_SHEET_CLICKED: 'wpt_winners_bottom_sheet_clicked',
  WPT_WINNER_CARD_CLICKED: 'wpt_winner_card_clicked',
  WPT_WINNER_CARD_SWIPED: 'wpt_winner_swipe',
  WPT_VIEW_ALL_EVENTS_CLICKED: 'wpt_view_all_events_clicked',
  WPT_ALL_EVENTS_TOURNAMENT_CLICKED: 'wpt_all_events_tournament_clicked',
  WPT_FT_CLICKED: 'wpt_ft_clicked',
  WPT_SHARE_CLICKED: 'wpt_share_clicked',

  // Money Maker
  MONEYMAKER_BANNER_CLICKED: 'moneymaker_banner_clicked',
  MONEYMAKER_TOURNAMENT_REGISTER_CLICKED: 'moneymaker_tournament_register_clicked',
  MONEYMAKER_FT_CLICKED: 'moneymaker_ft_clicked',
  MONEYMAKER_USER_CLICKED: 'moneymaker_user_clicked',
  MONEYMAKER_TOURNAMENT_LOBBY_CLICKED: 'moneymaker_tournament_lobby_clicked',
  MONEY_MAKER_DRAWER_CLICKED: 'moneymaker_drawer_clicked',
  MONEYMAKER_PLAYER_CARD_CLICKED: 'moneymaker_player_card_clicked',
  MONEYMAKER_PLAYER_CABINET_CLICKED: 'moneymaker_player_cabinet_clicked',
  MONEYMAKER_BRACELET_VIEW_ALL_CLICKED: 'moneymaker_braclet_view_all_clicked',

  // Birthday Task
  BIRTHDAY_NUDGE_EXPLORE_BUTTON_CLICKED: 'birthday_nudge_explore_button_clicked',
  BIRTHDAY_VIEW_EARNING_BUTTON_CLICKED: 'birthday_view_earning_button_clicked',

  // GOAT Winners
  GOAT_BOTTOM_SHEET_CLICKED: 'goat_winners_bottom_sheet_clicked',
  GOAT_WINNER_CARD_CLICKED: 'goat_winner_card_clicked',
  GOAT_WINNER_CARD_SWIPED: 'goat_winner_swipe',
  GOAT_SHARE_CLICKED: 'goat_share_clicked',

  POY_HOMEPAGE_BANNER_CLICKED: 'poy_homepage_banner_clicked',
  POY_NUDGE_CLICKED: 'poy_nudge_clicked',
  POY_PAGE_CLICKED: 'poy_page_clicked',

  // trophy and cabinet
  TROPHY_CABINET_SHARED: 'trophy_cabinet_shared',
  TROPHY_VISIT_TOURNAMENT_LOBBY_CLICKED: 'trophies_visit_tournament_lobby_clicked',
  TROPHIES_HOMEPAGE_NUDGE_APPEARED: 'trophies_homepage_nudge_appeared',
  TROPHIES_HOMEPAGE_NUDGE_CLICKED: 'trophies_homepage_nudge_clicked',
  TROPHIES_GO_TO_CABINET_BANNER_CLICKED: 'trophies_go_to_cabinet_banner_clicked',
  TROPHY_PAGE_VISITED: 'trophy_page_visited',
  TROPHY_CLICKED: 'trophy_clicked',
  TROPHY_INTRO_VIDEO_VIEWED: 'trophy_intro_video_viewed',
  TROPHY_INTRO_VIDEO_CANCEL: 'trophy_intro_video_cancel',
  TROPHY_INTRO_VIDEO_ENTER_NOW: 'trophy_intro_video_enter_now',
  TROPHY_INTRO_VIDEO_END: 'trophy_intro_video_end',

  // NPC Leaderboard
  NPC_QUESTION_MARK_CLICKED: 'npc_question_mark_clicked',
  NPC_TABS_CLICKED: 'npc_tabs_clicked',
  NPC_SCORE_INFO_CLICKED: 'npc_score_info_clicked',
  NPC_PLAYER_CARD_CLICKED: 'npc_player_card_clicked',
  NPC_TOURNAMENT_LEADERBOARD_CLICKED: 'npc_tournament_leaderboard_clicked',
  NPC_STATE_SELECTED: 'npc_state_selected',
  NPC_KYC_BUTTON_CLICKED: 'npc_kyc_button_clicked',
  NPC_STATE_RANK_CARD_CLICKED: 'npc_state_rank_card_clicked',
  NPC_VIEW_ALL_STATE_RANKING_CLICKED: 'npc_view_all_state_ranking_clicked',

  // TDS Promotion
  WITHDRAW_TDS_CARNIVAL_SPLASH_APPEARED: 'withdraw_tds_carnival_splash_appeared',
  WITHDRAW_TDS_WIDGET_INFO_ICON_CLICKED: 'withdraw_tds_widget_info_icon_clicked',

  // My Tickets
  MY_TICKETS_NUDGE_APPEARED: 'ticket_nudge_appeared',
  MY_TICKETS_NUDGE_CLICKED: 'ticket_nudge_clicked',
  MY_TICKETS_HOMEPAGE_CLICKED: 'ticket_homepage_clicked',
  MY_TICKETS_HOME_QUESTION_MARK_CLICKED: 'ticket_home_question_mark_clicked',
  MY_TICKETS_FILTERS_CLICKED: 'ticket_filters_clicked',
  MY_TICKETS_FILTERS_APPLIED: 'ticket_filters_applied',
  MY_TICKETS_SEARCH_CLICKED: 'ticket_search_clicked',
  MY_TICKETS_CARD_CLICKED: 'ticket_card_clicked',
  MY_TICKETS_DETAILS_TAB_CLICKED: 'ticket_details_tab_clicked',
  MY_TICKETS_DETAILS_TOURNAMENT_CARD_CLICKED: 'ticket_details_tournament_card_clicked',
  MY_TICKETS_DETAILS_REFUND_CLICKED: 'ticket_details_refund_clicked',
  MY_TICKETS_REFUND_ACTION_CLICKED: 'ticket_refund_action_clicked',
  MY_TICKETS_DETAILS_OTHER_TOURNAMENT_CLICKED: 'ticket_details_other_tournament_clicked',

  APP_HOMEPAGE_MUSIC: 'app_homepage_music',
  APP_HOMEPAGE_MUSIC_CONTROL: 'app_homepage_music_control',

  ...PERSONALISED_TARGET_EVENTS,
  ...PERSONALISED_TARGET_EVENTS_V2,
  ...TRUECALLER_EVENTS,
  ...INTERACTIVE_TUTORIAL_EVENTS,
  ...TRACK_EVENTS_SCHOOL,
  ...HAND_REPLAYER_EVENTS,
  ...MISSIONS_EVENTS,
  ...DEV_EVENTS,
  ...CASHIER_MAIN_EVENTS,
  ...BAD_BEAT_COUNTER_EVENTS,
  ...SPLASH_THE_POT_EVENTS,
  ...GAME_CAREER_EVENTS,
  ...RESPONSIBLE_GAMING_EVENTS,
  ...INTERACTIVE_RUN_IT_TWICE_EVENTS,
  ...NGE_TOURNAMENT_EVENTS,
  ...EV_CASHOUT_EVENTS,
  ...AIC_EVENTS,
  ...TOTAL_CASHBACK_SAVINGS_EVENTS,
  PSL_CLAIM: 'psl_claim'
}

export const EVENT_INITIATIONS = {
  LOBBY_HOME: 'LOBBY_HOME',
  HEADER_ADD_CASH: 'HEADER_ADD_CASH',
  BUY_IN_MODAL: 'BUY_IN_MODAL',
  TOP_UP_MODAL: 'TOP_UP_MODAL',
  TOURNEY_DETAILS: 'TOURNEY_DETAILS',
  OFFERS: 'OFFERS',
  GAME_TABLE: 'GAME_TABLE',
  TABLE_MENU: 'TABLE_MENU',
  TABLE_CHAT: 'TABLE_CHAT',
  TABLE_PLAYER_DETAILS: 'TABLE_PLAYER_DETAILS',
  TABLE_THEME: 'TABLE_THEME',
  LOBBY_MORE: 'LOBBY_MORE',
  CASH_GAME_ITEM_MODAL: 'CASH_GAME_ITEM_MODAL',
  ACTIVE_TABLE_BADGE: 'ACTIVE_TABLE_BADGE',
  BANNERS: 'BANNERS',
  TOURNEY_LIST: 'TOURNEY_LIST',
  TOURNEY_FILTER_MODAL: 'TOURNEY_FILTER_MODAL',
  HOME_CASH_GAMES: 'HOME_CASH_GAMES',
  HOME_TOURNEY: 'HOME_TOURNEY',
  MORE_MENU: 'MORE_MENU',
  INVALID_SESSION_SCREEN: 'INVALID_SESSION_SCREEN',
  LOGOUT_SCREEN: 'LOGOUT_SCREEN',
  PUSH_NOTIFICATION: 'PUSH_NOTIFICATION',
  HOME_PRIVATE_GAMES_SHARE_TABLE_MODAL: 'HOME_PRIVATE_GAMES_SHARE_TABLE_MODAL'
}

export const TUTORIAL_TABLE_JOINED = 'TutorialTableJoined'
