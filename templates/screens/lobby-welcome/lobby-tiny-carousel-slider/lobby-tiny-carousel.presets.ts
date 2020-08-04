import SpinningWheel from './assets/spinning-wheel-lottie.json'
import Card from './assets/card-lottie.json'
import PromotionLottie from './assets/promotion-lottie.json'

import SpinningWheelNew from './assets/spinning-wheel-lottie-new.json'
import CardNew from './assets/card-lottie-new.json'
import PromotionLottieNew from './assets/promotion-lottie-new.json'

const flag = true

export default {
  'lottie-1':
    [
      {
        source: flag ? SpinningWheel : SpinningWheelNew,
        name: 'Spin The Wheel',
      },
      {
        source: flag ? Card : CardNew,
        name: 'How To Play Poker',
      },
      {
        source: flag ? PromotionLottie : PromotionLottieNew,
        name: 'Promotions',
      },
    ],
  'lottie-2':
    [
      {
        source: flag ? Card : CardNew,
        name: 'How To Play Poker',
      },
      {
        source: flag ? Card : CardNew,
        name: 'How To Play Poker',
      },
      {
        source: flag ? Card : CardNew,
        name: 'How To Play Poker',
      },
    ],
  'lottie-3':
    [
      {
        source: flag ? PromotionLottie : PromotionLottieNew,
        name: 'Promotions',
      },
      {
        source: flag ? PromotionLottie : PromotionLottieNew,
        name: 'Promotions',
      },
      {
        source: flag ? PromotionLottie : PromotionLottieNew,
        name: 'Promotions',
      },
    ],
}
