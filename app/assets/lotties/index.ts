import { config } from '@config'
import { StoreRef } from '@models'
import { Device } from '@baazi-games/rn-utils-device'

export const STATIC_LOTTIES_CONFIG_BASE_URL = `${config.STATIC_ASSETS_BASE_URL}/assets/lotties`
const LOTTIES_REMOTE_PATH = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/lotties`

export const Emojis = {
  /**  Emoji */
  Emoji0: { uri: 'emoji_lottie_0.lottie' },
  Emoji1: { uri: 'emoji_lottie_1.lottie' },
  Emoji2: { uri: 'emoji_lottie_2.lottie' },
  Emoji3: { uri: 'emoji_lottie_3.lottie' },
  Emoji4: { uri: 'emoji_lottie_4.lottie' },
  Emoji5: { uri: 'emoji_lottie_5.lottie' },
  Emoji6: { uri: 'emoji_lottie_6.lottie' },
  Emoji7: { uri: 'emoji_lottie_7.lottie' },
  Emoji8: { uri: 'emoji_lottie_8.lottie' },
  Emoji9: { uri: 'emoji_lottie_9.lottie' },
  Emoji10: { uri: 'emoji_lottie_10.lottie' },
  Emoji11: { uri: 'emoji_lottie_11.lottie' },
  Emoji12: { uri: 'emoji_lottie_12.lottie' },
  Emoji13: { uri: 'emoji_lottie_13.lottie' },
  Emoji14: { uri: 'emoji_lottie_14.lottie' },
  Emoji16: { uri: 'emoji_lottie_16.lottie' },
  Emoji17: { uri: 'emoji_lottie_17.lottie' },
  Emoji18: { uri: 'emoji_lottie_18.lottie' },
  Emoji19: { uri: 'emoji_lottie_19.lottie' },
  Emoji20: { uri: 'emoji_lottie_20.lottie' },
  Emoji21: { uri: 'emoji_lottie_21.lottie' },
  Emoji22: { uri: 'emoji_lottie_22.lottie' },
  Emoji23: { uri: 'emoji_lottie_23.lottie' },
  Emoji24: { uri: 'emoji_lottie_24.lottie' },
  Emoji25: { uri: 'emoji_lottie_25.lottie' },
  Emoji26: { uri: 'emoji_lottie_26.lottie' },
  Emoji31: { uri: 'emoji_lottie_31.lottie' },
  Emoji33: { uri: 'emoji_lottie_33.lottie' },
  Emoji34: { uri: 'emoji_lottie_34.lottie' },
  Emoji35: { uri: 'emoji_lottie_35.lottie' },
  Emoji36: { uri: 'emoji_lottie_36.lottie' },
  Emoji37: { uri: 'emoji_lottie_37.lottie' },
  Emoji38: { uri: 'emoji_lottie_38.lottie' },
  Emoji39: { uri: 'emoji_lottie_39.lottie' },
  Emoji40: { uri: 'emoji_lottie_40.lottie' },
  Emoji41: { uri: 'emoji_lottie_41.lottie' },
  Emoji42: { uri: 'emoji_lottie_42.lottie' },
  Emoji43: { uri: 'emoji_lottie_43.lottie' },
  Emoji44: { uri: 'emoji_lottie_44.lottie' },
  Emoji45: { uri: 'emoji_lottie_45.lottie' },
  Emoji46: { uri: 'emoji_lottie_46.lottie' },
  Emoji47: { uri: 'emoji_lottie_47.lottie' },

  // Coin Emojis
  Emoji48: { uri: 'emoji_lottie_48.lottie' },
  Emoji49: { uri: 'emoji_lottie_49.lottie' },
  Emoji50: { uri: 'emoji_lottie_50.lottie' },
  Emoji51: { uri: 'emoji_lottie_51.lottie' },
  Emoji52: { uri: 'emoji_lottie_52.lottie' },
  Emoji53: { uri: 'emoji_lottie_53.lottie' },

  Emoji54: { uri: 'emoji_lottie_54.lottie' },
  Emoji55: { uri: 'emoji_lottie_55.lottie' },

  // AIC Emojis
  Emoji1001: { uri: 'emoji_lottie_1001.lottie' },
  Emoji1002: { uri: 'emoji_lottie_1002.lottie' },
  Emoji1003: { uri: 'emoji_lottie_1003.lottie' },
  Emoji1004: { uri: 'emoji_lottie_1004.lottie' },
  Emoji1005: { uri: 'emoji_lottie_1005.lottie' },
  Emoji1006: { uri: 'emoji_lottie_1006.lottie' },
  Emoji1007: { uri: 'emoji_lottie_1007.lottie' },
  Emoji1008: { uri: 'emoji_lottie_1008.lottie' }
}

export const Throwables = {
  Emoji100: { uri: 'emoji_lottie_100.lottie' },
  Emoji101: { uri: 'emoji_lottie_101.lottie' },
  Emoji102: { uri: 'emoji_lottie_102.lottie' },
  Emoji103: { uri: 'emoji_lottie_103.lottie' },
  Emoji104: { uri: 'emoji_lottie_104.lottie' },
  Emoji105: { uri: 'emoji_lottie_105.lottie' },
  Emoji106: { uri: 'emoji_lottie_106.lottie' },
  Emoji107: { uri: 'emoji_lottie_107.lottie' },
  Emoji108: { uri: 'emoji_lottie_108.lottie' },
  Emoji109: { uri: 'emoji_lottie_109.lottie' },
  Emoji110: { uri: 'emoji_lottie_110.lottie' },
  Emoji111: { uri: 'emoji_lottie_111.lottie' },
  Emoji112: { uri: 'emoji_lottie_112.lottie' },
  Emoji113: { uri: 'emoji_lottie_113.lottie' },
  Emoji114: { uri: 'emoji_lottie_114.lottie' },
  Emoji115: { uri: 'emoji_lottie_115.lottie' },
  Emoji116: { uri: 'emoji_lottie_116.lottie' },
  Emoji117: { uri: 'emoji_lottie_117.lottie' },
  Emoji118: { uri: 'emoji_lottie_118.lottie' },

  // AIC Throwables
  Emoji2001: { uri: 'emoji_lottie_2001.lottie' },
  Emoji2002: { uri: 'emoji_lottie_2002.lottie' },
  Emoji2003: { uri: 'emoji_lottie_2003.lottie' },
  Emoji2004: { uri: 'emoji_lottie_2004.lottie' },
  Emoji2005: { uri: 'emoji_lottie_2005.lottie' },

  // Testing
  Emoji200: { uri: 'emoji_lottie_200.lottie' },
  Emoji201: { uri: 'emoji_lottie_201.lottie' }
}

export const SplashLotties = {
  SplashPotTease: { uri: 'splash_pot_tease_mobile_v4.lottie' },
  SplashPotNormal: { uri: 'splash_pot_normal_mobile_v5.lottie' },
  SplashPotMega: { uri: 'splash_pot_mega_mobile_v5.lottie' },
  SplashPotWinner: { uri: 'splash_pot_winner.lottie' },
  SplashPotWinnerPopup: { uri: 'splash_pot_popup.lottie' },
  SplashModalHeader: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/splash-stats/splash-modal-header.lottie` }
}

export const SplashV2Lotties = {
  SplashPotNormalV2: { uri: 'splash_pot_normal_v2.lottie' },
  SplashPotTeaseV2: { uri: 'splash_pot_tease_v2.lottie' },
  SplashPotMegaV2: { uri: 'splash_pot_mega_v2.lottie' },
  SplashPotWinnerV2: { uri: 'splash_pot_winner_v2.lottie' },
  SplashPotWinnerText: { uri: 'splash_pot_winner_text.lottie' }
}

export const BombPotLotties = {
  BombPot: { uri: 'bomb_pot_bomb.lottie' },
  BombPotSmoke: { uri: 'bomb_pot_smoke.lottie' }
}

export const LeaderboardLotties = {
  LeaderboardPrizePool: { uri: `${LOTTIES_REMOTE_PATH}/other/prize_pool.lottie` }
}

export const TourneyMessagesLotties = {
  TourneyMessagesBlindsUp: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-blinds-up.lottie` },
  TourneyMessagesCancel: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-cancel.lottie` },
  TourneyMessagesBreak: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-break.lottie` },
  TourneyMessagesHFH: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-hfh.lottie` },
  TourneyMessagesPause: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-pause.lottie` },
  TourneyMessagesShift: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-table-shift.lottie` },
  TourneyMessagesRebuy: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-rebuy.lottie` },
  TourneyMessagesDealMaking: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-deal-making.lottie` },
  TourneyMessagesBlindRollback: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tourney-messages-lottie/tourney-message-blind-rollback.lottie` }
}

export const Lotties = {
  ...Emojis,
  ...Throwables,
  ...SplashLotties,
  ...LeaderboardLotties,
  ...BombPotLotties,
  ...SplashV2Lotties,
  ...TourneyMessagesLotties,

  /** Game Blocks */
  Timer: { uri: 'timer.lottie' },
  Winner: { uri: 'winner.lottie' },
  WinnerNew: { uri: 'winner_new.lottie' },
  WinnerButton: { uri: 'winner_button.lottie' },

  /** Game Modals */
  /** Chips Offload */
  ChipsOffload: { uri: 'chips_offload.lottie' },

  /** Winner Popup */
  WinnerPopupRays: { uri: 'winner_popup_rays.lottie' },
  WinnerPopupChip: { uri: 'winner_popup_chip.lottie' },
  WinnerPopupTrophy: { uri: 'winner_popup_trophy.lottie' },
  WinnerPopupGCeleb: { uri: 'winner_popup_golden_celebration.lottie' },
  WinnerPopupTCeleb: { uri: 'winner_popup_tourney_celebration.lottie' },
  WinnerPopupTRank1: { uri: 'winner_popup_tourney_rank_1.lottie' },
  WinnerPopupTRank2: { uri: 'winner_popup_tourney_rank_2.lottie' },
  WinnerPopupTRank3: { uri: 'winner_popup_tourney_rank_3.lottie' },

  /**  Tutorial */
  TutorialConfetti: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_confetti.lottie` },
  TutorialArrow2: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_arrow_2.lottie` },
  TutorialArrow3: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_arrow_3.lottie` },
  TutorialArrow4: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_arrow_4.lottie` },
  TutorialArrowRanking: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_arrow_ranking.lottie` },
  TutorialCardsPreview: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_cards_preview.lottie` },
  TutorialFingerGesture: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_finger_gesture.lottie` },
  TutorialPulse: { uri: `${LOTTIES_REMOTE_PATH}/tutorial/tutorial_pulse.lottie` },

  /** Leaderboard */
  LeaderboardWallet: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_wallet.lottie` },
  LeaderboardLiveGame: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_live_game.lottie` },
  LeaderboardNotStarted: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_not_started.lottie` },
  LeaderboardGoldMedal: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_gold_medal.lottie` },
  LeaderboardSilverMedal: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_silver_medal.lottie` },
  LeaderboardBronzeMedal: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_bronze_medal.lottie` },
  LeaderboardRupee: { uri: `${LOTTIES_REMOTE_PATH}/leaderboard/leaderboard_rupee.lottie` },

  /** Personalised Target */
  PTargetCongrats: { uri: `${LOTTIES_REMOTE_PATH}/other/ptarget_congrats.lottie` },

  /** Bad Beat */
  BBCUnlock: { uri: `${LOTTIES_REMOTE_PATH}/bad-beat/bbc_unlock.lottie` },

  /** Cashier Transactions */
  CashierBonusChest: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_bonus_chest.lottie` },
  CashierGiftCardError: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_gift_card_error.lottie` },
  CashierGiftCardSuccess: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_gift_card_success.lottie` },
  CashierConfetti: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_confetti.lottie` },
  CashierPaymentFailed: { uri: 'cashier_payment_failed.lottie' },
  CashierPaymentSuccess: { uri: 'cashier_payment_success.lottie' },
  CashierPaymentPending: { uri: 'cashier_payment_pending.lottie' },
  CashierWithdrawTxSuccess: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_withdraw_tx_success.lottie` },
  CashierWithdrawTxInProgress: { uri: `${LOTTIES_REMOTE_PATH}/cashier/cashier_withdraw_tx_in_progress.lottie` },
  CashierTransactionApiFailed: require('./json/cashier-transaction-api-failed.json'),
  ConfettiLottie: require('./json/confetti.json'),
  PulsingCircle: require('./json/pulsing-circle.json'),

  /** FooterIcons */
  FooterHomeDark: { uri: 'footer_home_dark.lottie' },
  FooterHomeLight: { uri: 'footer_home_light.lottie' },
  FooterCashierDark: { uri: 'footer_cashier_dark.lottie' },
  FooterCashierLight: { uri: 'footer_cashier_light.lottie' },
  FooterMenuDark: { uri: 'footer_menu_dark.lottie' },
  FooterMenuLight: { uri: 'footer_menu_light.lottie' },
  FooterRefer: { uri: 'footer_refer.lottie' },
  FooterPokerTv: { uri: 'footer_poker_tv_v2.lottie' },
  FooterLearnPoker: { uri: 'footer_learn_poker.lottie' },
  FooterPokerShots: { uri: 'footer_poker_shots.lottie' },
  PokerShotsV2: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/poker-shots/pokershot.lottie` },
  TcocSelected: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tcoc-bottom-tabs/tcoc-selected.lottie` },
  TcocUnSelected: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/tcoc-bottom-tabs/tcoc-unselected.lottie` },
  NPSHomeLight: { uri: 'nps_active.lottie' },
  NPSHomeDark: { uri: 'nps_inactive.lottie' },
  /** Others */
  AppUpdates: { uri: 'update.lottie' },
  AppMaintenance: { uri: 'maintenance.lottie' },
  AppNoInternet: { uri: 'no_internet.lottie' },

  /** KYC */
  KYCAadhaarScan: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_aadhar_scan.lottie` },
  KYCCheckbox: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_check_box.lottie` },
  KYCEncashWinnings: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_encash_winning.lottie` },
  KYCFaceScan: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_face_scan.lottie` },
  KYCFetchDocuments: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_fetch_documents.lottie` },
  KYCFetchSuccess: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_fetch_success.lottie` },
  KYCIDCardScan: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_id_cardard_scan.lottie` },
  KYCPANScan: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_pan_scan.lottie` },
  KYCUnlockCash: { uri: `${LOTTIES_REMOTE_PATH}/kyc/kyc_unlock_cash.lottie` },

  Bell: { uri: 'bell_lottie.lottie' },
  CoinRupee: { uri: `${LOTTIES_REMOTE_PATH}/other/coin_rupee.lottie` },
  PokerTvLiveSignal: require('./json/poker-tv-live.json'),
  MoneyMakerBracelet: require('./json/money-maker-bracelet.json'),
  NotificationBell: require('./json/notification-bell.json'),
  NewTag: { uri: 'new_tag.lottie' },
  Loader: { uri: 'loader.lottie' },
  Uploading: { uri: `${LOTTIES_REMOTE_PATH}/other/uploading.lottie` },
  AlarmClock: require('./json/alarm-clock.json'),
  Bulb: require('./json/bulb-lottie.json'),
  PlayerEliminated: require('./json/player-eliminated-v4.json'),

  /** OFC */
  OFCFantasy: { uri: 'fantasy_lottie.lottie' },
  OfcConfettie: require('./json/ofc-confetti.json'),
  PoyConfetti: require('./json/poy-confetti.json'),

  CoinAnimation: require('./json/coin-animation.json'),
  LoaderDots: require('./json/loader-dots.json'),
  StarBlink: require('./json/star-blink.json'),
  CircularFlash: require('./json/circular-flash.json'),
  GstConfetti: require('./json/gst-confetti.json'),
  Heart: require('./json/heart.json'),
  Hurray: require('./json/hurray.json'),

  /** IPM */
  IPMBottomSheet: { uri: `${LOTTIES_REMOTE_PATH}/other/ipm_bottom_sheet.lottie` },

  /** G.O.A.T */
  GoatBottomSheet: { uri: `${LOTTIES_REMOTE_PATH}/other/goat_winners_bottom_sheet.lottie` },

  /** WPT */
  WPTBottomSheet: { uri: `${LOTTIES_REMOTE_PATH}/other/wpt_bottom_sheet.lottie` },

  /** NPS */
  NPSBottomSheet: { uri: 'nps_winner_bottom_sheet.lottie' },

  BirthdayConfetti: require('./json/birthday-confetti.json'),

  // Trophy Cabinet
  TrophyModalConfetti: { uri: `${LOTTIES_REMOTE_PATH}/trophy-cabinet/trophy_winner_confetti.lottie` },
  TrophyTutorialHand: { uri: `${LOTTIES_REMOTE_PATH}/trophy-cabinet/hand_lottie.lottie` },
  TrophyTutorialArrow: { uri: `${LOTTIES_REMOTE_PATH}/trophy-cabinet/arrow_lottie.lottie` },

  LoaderV2Blue: require('./json/loader-v2-blue.json'),
  LoaderV3Chip: { uri: 'loader_chip_rotation.lottie' },
  HandPointerRipple: require('./json/hand-pointer-ripple.json'),
  RotationFlip: require('./json/rotation-flip.json'),

  CircleIconAlert: { uri: 'circle_icon_alert.lottie' },

  NPSDuring: { uri: `${LOTTIES_REMOTE_PATH}/other/nps_during.lottie` },

  InviteLetter: require('./json/invite.json'),

  /** NPC Glorification */
  CrownShowNPC: { uri: 'npc_glorify_crown.lottie' },
  CrownHideNPC: { uri: 'npc_hide_crown.lottie' },

  ShuffledUpDeal: { uri: 'shuffled_up_deal.lottie' },

  /** NPC Post */
  FireContenders: require('./json/fire_contenders.json'),
  FireHero: require('./json/fire_state_hero.json'),
  NPSBottom: require('./json/nps_bottom.json'),
  NPSBottomTap: require('./json/nps_bottom_aftertap.json'),
  NPSPostChampion: require('./json/nps_post_champion.json'),

  /** All-In Club */
  AicSelfPowerUp: { uri: 'aic_self_power_up.lottie' },
  AicOfpSelfPowerUp: { uri: 'aic_ofp_self_power_up.lottie' },
  AicOpponentPowerUp: { uri: 'aic_opponent_power_up.lottie' },
  AicPowerUpParticles: { uri: 'aic_power_up_particles.lottie' },
  AicSelfPowerUpDrop: { uri: 'aic_self_power_up_drop.lottie' },
  ButtonRocket: { uri: 'button_rocket.lottie' },
  GoldenConfetti: require('./json/golden_confetti.json'),

  InteractiveTimer: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/interactive-rit/interactive_timer.lottie` },

  MoneyMakerSelected: { uri: 'money_maker_selected.lottie' },
  MoneyMakerUnSelected: { uri: 'money_maker_unselected.lottie' },

  /** TCS */
  POTAnimationOpt: require('./json/pot_animation_opt.json'),

  /** Poker Tv */
  PokerTvNewTag: { uri: 'poker_tv_new_tag.lottie' },
  PokerTvTransition: require('./json/poker-tv-transition.json'),
  PBUpgardeMsiteSelected: { uri: 'pb_upgrade_selected.lottie' },
  PBUpgardeMsiteUnSelected: { uri: 'pb_upgrade_unselected.lottie' },
  EmojiFeedback1: { uri: 'emoji_feedback_1.lottie' },
  EmojiFeedback2: { uri: 'emoji_feedback_2.lottie' },
  EmojiFeedback3: { uri: 'emoji_feedback_3.lottie' },
  EmojiFeedback4: { uri: 'emoji_feedback_4.lottie' },
  EmojiFeedback5: { uri: 'emoji_feedback_5.lottie' },
  FeedbackSuccess: { uri: 'feedback_success.lottie' },
  PokerTvVideoLike: { uri: 'pokertv_video_like.lottie' },
  PokerTvShortsFire: { uri: 'shorts_fire.lottie' },
  ITMStart: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/game-table/in-the-money.lottie` },
  BubblePhaseStart: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/game-table/bubble-phase.lottie` },
  FTStart: { uri: `${STATIC_LOTTIES_CONFIG_BASE_URL}/game-table/ft-animation-v1.lottie` }
}

export const getEmojiSource = (lottieId: number, required = false): { uri: string } => {
  if (!Device.isRelease) {
    if (lottieId === 99998) {
      return { uri: StoreRef.store?.AppStateStore?.designTestEmojiUri || '' }
    } else if (lottieId === 99999) {
      return { uri: StoreRef.store?.AppStateStore?.designTestThrowableUri || '' }
    }
  }
  return Lotties[`Emoji${lottieId}`] || (required ? Lotties.Emoji20 : null)
}
