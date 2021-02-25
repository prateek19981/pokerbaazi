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
import { images } from '@utils'

const flag = true

export default {
  'lottie-1':
    [
      {
        // source: flag ? InviteLottie : SpinningWheel,
        name: 'Invite Friends',
        imageSource: images['image_invite'],
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'Referral'
        }
      },
      {
        // source: flag ? HowToPlayLottie : SpinningWheel,
        name: 'How To Play Poker',
        imageSource: images['image_how_to_play'],
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
          browserRedirection: 'internal'
        }
      },
      {
        // source: flag ? PromotionsLottie : SpinningWheel,
        name: 'APT',
        imageSource: images['image_apt'],
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'TOURNAMENT',
          subGameType: 'TAB3',
        }
      }
    ],
  'lottie-2':
    [
      {
        // source: flag ? LeaderboardsLottie : SpinningWheel,
        name: 'Super FreeRolls',
        imageSource: images['image_leaderboards'],
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'FREEROLL',
          subGameType: 'TAB1',
        }
      },
      {
        // source: flag ? OffersLottie : SpinningWheel,
        name: 'Coupon Codes',
        imageSource: images['image_offers'],
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'CashierOffers'
        }
      },
      {
        // source: flag ? PromotionsLottie : SpinningWheel,
        name: 'Promotions',
        imageSource: images['image_promotions'],
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://www.pokerbaazi.com/promotions',
          browserRedirection: 'internal'
        }
      }
    ],
  'lottie-3':
    [
      {
        // source: flag ? RummyBaaziLottie : SpinningWheel,
        name: 'RummyBaazi',
        imageSource: images['image_rummy_baazi'],
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://rummybaazi.app.link/poker-mobile-app',
          browserRedirection: 'external'
        }
      },
      {
        // source: flag ? BalleBaaziLottie : SpinningWheel,
        name: 'BalleBaazi',
        imageSource: images['image_balle_baazi'],
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://ballebaazi.app.link/iLTsPandlQ?~campaign=Download01',
          browserRedirection: 'external'
        }
      },
      {
        // source: flag ? BMGLottie : SpinningWheel,
        name: 'Baazi Mobile Gaming',
        imageSource: images['image_bmg'],
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'CASH'
        }
      }
    ]
}
