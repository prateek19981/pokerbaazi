import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'

export const remoteImages = {
  'image_free_join_vip': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/join-vip.webp`),
  'image_game_type_logo_1': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/image_game_type_logo_1.webp`),
  'image_game_type_logo_2': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/image_game_type_logo_2.webp`),
  'image_game_type_logo_17': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/image_game_type_logo_17.webp`),
  'image_game_type_logo_20': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/image_game_type_logo_20.webp`),
  'image_game_type_logo_18': getRemoteSource(`${config.REMOTE_ASSETS_URL}/free-app/image_game_type_logo_18.webp`),
}

export const images = {
  ...remoteImages,
  'image_splash': getSource(require('../../screens/app-starter/assets/splash-screen-school.webp')),
  'image_quiz_placeholder': getSource(require('../../components/poker-school-quiz-card/assets/quiz.png')),

  'image_filled_star': getSource(require('../../screens/poker-school-video-player/assets/star-filled.png')),
  'image_unfilled_star': getSource(require('../../screens/poker-school-video-player/assets/star-unfilled.png')),

  'image_no_data_school_1': getSource(require('../../components/generic-error-lottie/assets/no-data.webp')),
  'image_no_data_school_2': getSource(require('../../components/generic-error-lottie/assets/no-data-2.webp')),
  'image_no_data_school_3': getSource(require('../../components/generic-error-lottie/assets/no-data-3.webp')),

  'image_Beginner_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-inactive.png')),
  'image_Beginner_complete': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-complete.png')),
  'image_Intermediate_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-inactive.png')),
  'image_Intermediate_complete': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-complete.png')),
  'image_Expert_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/advance-inactive.png')),
  'image_Expert_complete': getSource(require('../../components/poker-school-welcome-modal/assets/expert-complete.png')),
  'image_Beginner_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-bazigar.png')),
  'image_Intermediate_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-bazigar.png')),
  'image_Expert_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/expert-bazigar.png')),

  'image_welcome_background': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/guest-welcome-background.webp')),
  'signup_brand_logo': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/sign-up-brand-logo-school.webp')),
  'image_cash_games_blinds_icon': getSource(require('../../components/game-list/cash-games/cash-game-list-item/assets/cash-games-blinds-icon.png')),

  'poker_school_thank_you_bg': getSource(require('../../screens/poker-school-video-player/assets/thank-you-bg.webp')),
  'poker_school_freerolls_card': getSource(require('../../screens/poker-school-video-player/assets/freerolls.webp')),
  'poker_school_practice_card': getSource(require('../../screens/poker-school-video-player/assets/practice-games.webp'))
}
