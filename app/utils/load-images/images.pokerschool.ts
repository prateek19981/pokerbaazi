import { getSource } from './images.utils'

export const remoteImages = {
}

export const images = {
  ...remoteImages,
  'image_splash': getSource(require('../../screens/app-starter/assets/splash-screen-school.jpg')),
  'image_quiz_placeholder': getSource(require('../../components/poker-school-quiz-card/assets/quiz.png')),

  'image_filled_star': getSource(require('../../screens/poker-school-video-player/assets/star-filled.png')),
  'image_unfilled_star': getSource(require('../../screens/poker-school-video-player/assets/star-unfilled.png')),

  'image_no_data_school_1': getSource(require('../../components/generic-error-lottie/assets/no-data.png')),
  'image_no_data_school_2': getSource(require('../../components/generic-error-lottie/assets/no-data-2.png')),
  'image_no_data_school_3': getSource(require('../../components/generic-error-lottie/assets/no-data-3.png')),

  'image_Beginner_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-inactive.png')),
  'image_Beginner_complete': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-complete.png')),
  'image_Intermediate_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-inactive.png')),
  'image_Intermediate_complete': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-complete.png')),
  'image_Expert_inactive': getSource(require('../../components/poker-school-welcome-modal/assets/advance-inactive.png')),
  'image_Expert_complete': getSource(require('../../components/poker-school-welcome-modal/assets/expert-complete.png')),
  'image_Beginner_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/beginner-bazigar.png')),
  'image_Intermediate_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/intermediate-bazigar.png')),
  'image_Expert_welcome': getSource(require('../../components/poker-school-welcome-modal/assets/expert-bazigar.png')),

  'poker_school_image_welcome_background': getSource(require('../../screens/guest-welcome/assets/guest-welcome-background.png')),
  'poker_school_signup_brand_logo': getSource(require('../../screens/poker-school-guest-login-mobile-number/assets/sign-up-brand-logo.webp')),
  'image_pokerschool_logo': getSource(require('../../screens/poker-school-guest-welcome/assets/pokerbaazi-logo.png')),
  'welcome_carousel_pokerschool_banner_1': getSource(require('../../screens/poker-school-guest-welcome/assets/welcome-carousel-pokerschool-banner-1.webp')),
  'welcome_carousel_pokerschool_banner_2': getSource(require('../../screens/poker-school-guest-welcome/assets/welcome-carousel-pokerschool-banner-2.webp')),
  'welcome_carousel_pokerschool_banner_3': getSource(require('../../screens/poker-school-guest-welcome/assets/welcome-carousel-pokerschool-banner-3.webp')),

  'poker_school_logo_register': getSource(require('../../screens/poker-school-guest-register/assets/poker-school-logo-register.png')),
  'poker_school_logo': getSource(require('../../screens/poker-school-guest-login-mobile-number/assets/poker-school-logo.png')),
  'poker_school_coin_card': getSource(require('../../screens/poker-school-guest-login-mobile-number/assets/poker-school-coin-card.webp')),
  'poker_school_heart_image': getSource(require('../../screens/poker-school-guest-login-mobile-number/assets/poker-school-heart-image.png')),
  'poker_school_otp_image': getSource(require('../../screens/poker-school-guest-one-time-password/assets/poker-school-otp-image.png')),
}
