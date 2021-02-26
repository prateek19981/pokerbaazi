import { images } from '@utils'

export default {
  'tinyCarousel1':
    [
      {
        name: 'Invite Friends',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/invite.png',
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'Referral'
        }
      },
      {
        name: 'How To Play Poker',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/how-to-play.png',
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
          browserRedirection: 'internal'
        }
      },
      {
        name: 'APT',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/apt.png',
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'TOURNAMENT',
          subGameType: 'TAB3',
        }
      }
    ],
  'tinyCarousel2':
    [
      {
        name: 'Super FreeRolls',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/leaderboards.png',
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'FREEROLL',
          subGameType: 'TAB1',
        }
      },
      {
        name: 'Coupon Codes',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/offers.png',
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'CashierOffers'
        }
      },
      {
        name: 'Promotions',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/promotions.png',
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://www.pokerbaazi.com/promotions',
          browserRedirection: 'internal'
        }
      }
    ],
  'tinyCarousel3':
    [
      {
        name: 'RummyBaazi',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/rummy-baazi.png',
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://rummybaazi.app.link/poker-mobile-app',
          browserRedirection: 'external'
        }
      },
      {
        name: 'BalleBaazi',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/balle-baazi.png',
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://ballebaazi.app.link/iLTsPandlQ?~campaign=Download01',
          browserRedirection: 'external'
        }
      },
      {
        name: 'Baazi Mobile Gaming',
        imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/bmg.png',
        redirectionType: 'GAMELISTING',
        redirectionParams: {
          gameType: 'CASH'
        }
      }
    ]
}
