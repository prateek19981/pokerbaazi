import SpinningWheel from './assets/lottie/spinning-wheel-lottie.json'
import Card from './assets/lottie/card-lottie.json'
import PromotionLottie from './assets/lottie/promotion-lottie.json'

import SpinningWheelNew from './assets/lottie/spinning-wheel-lottie-new.json'
import CardNew from './assets/lottie/card-lottie-new.json'
import PromotionLottieNew from './assets/lottie/promotion-lottie-new.json'

import InviteLottie from './assets/lottie/invite-lottie.json'
import HowToPlayLottie from './assets/lottie/how-to-play-lottie.json'
import PromotionsLottie from './assets/lottie/promotions-lottie.json'
import LeaderboardsLottie from './assets/lottie/leaderboards-lottie.json'
import OffersLottie from './assets/lottie/offers-lottie.json'
import TicketsLottie from './assets/lottie/tickets-lottie.json'
import RummyBaaziLottie from './assets/lottie/rummy-baazi-lottie.json'
import BalleBaaziLottie from './assets/lottie/balle-baazi-lottie.json'
import BMGLottie from './assets/lottie/bmg-lottie.json'

const InviteImage = require('./assets/image/invite.png')
const HowToPlayImage = require('./assets/image/how-to-play.png')
const PromotionsImage = require('./assets/image/promotions.png')
const LeaderboardsImage = require('./assets/image/leaderboards.png')
const OffersImage = require('./assets/image/offers.png')
const APTImage = require('./assets/image/apt.jpg')
const RummyBaaziImage = require('./assets/image/rummy-baazi.png')
const BalleBaaziImage = require('./assets/image/balle-baazi.png')
const BMGImage = require('./assets/image/bmg.png')

const flag = true

export default {
  'lottie-1':
    [
      {
        source: flag ? InviteLottie : SpinningWheel,
        name: 'Invite Friends',
        imageSource: InviteImage,
        redirectionType: 'screen',
        redirectionUrl: 'Referral'
      },
      {
        source: flag ? HowToPlayLottie : SpinningWheel,
        name: 'How To Play Poker',
        imageSource: HowToPlayImage,
        redirectionType: 'browser',
        redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
        redirectionParams: {
          browserRedirection: 'internal'
        }
      },
      {
        source: flag ? PromotionsLottie : SpinningWheel,
        name: 'APT',
        imageSource: APTImage,
        redirectionType: 'game-listing',
        redirectionParams: {
          gameType: 'TOURNAMENT',
          subGameType: 'TAB3',
        }
      }
    ],
  'lottie-2':
    [
      {
        source: flag ? LeaderboardsLottie : SpinningWheel,
        name: 'Super FreeRolls',
        imageSource: LeaderboardsImage,
        redirectionType: 'game-listing',
        redirectionParams: {
          gameType: 'FREEROLL',
          subGameType: 'TAB1',
        }
      },
      {
        source: flag ? OffersLottie : SpinningWheel,
        name: 'Coupon Codes',
        imageSource: OffersImage,
        redirectionType: 'screen',
        redirectionUrl: 'CashierOffers'
      },
      {
        source: flag ? PromotionsLottie : SpinningWheel,
        name: 'Promotions',
        imageSource: PromotionsImage,
        redirectionType: 'browser',
        redirectionUrl: 'https://www.pokerbaazi.com/promotions',
        redirectionParams: {
          browserRedirection: 'internal'
        }
      }
    ],
  'lottie-3':
    [
      {
        source: flag ? RummyBaaziLottie : SpinningWheel,
        name: 'RummyBaazi',
        imageSource: RummyBaaziImage,
        redirectionType: 'browser',
        redirectionUrl: 'https://rummybaazi.app.link/poker-mobile-app',
        redirectionParams: {
          browserRedirection: 'external'
        }
      },
      {
        source: flag ? BalleBaaziLottie : SpinningWheel,
        name: 'BalleBaazi',
        imageSource: BalleBaaziImage,
        redirectionType: 'browser',
        redirectionUrl: 'https://ballebaazi.app.link/iLTsPandlQ?~campaign=Download01',
        redirectionParams: {
          browserRedirection: 'external'
        }
      },
      {
        source: flag ? BMGLottie : SpinningWheel,
        name: 'Baazi Mobile Gaming',
        imageSource: BMGImage,
        redirectionType: 'game-listing',
        redirectionParams: {
          gameType: 'CASH'
        }
      }
    ]
}
