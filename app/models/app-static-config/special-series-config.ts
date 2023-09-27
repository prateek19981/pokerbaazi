export const specialSeriesConfig = {
  specialSeriesEnabled: false,
  homeScreenConfig: {
    mainScreenSections: [
      {
        type: 'CAROUSAL',
        enabled: false,
        items: [
          {
            name: 'Tournament',
            buttonText: 'Tournament',
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/banner/images/01182023161748581c.webp',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'TOURNAMENT',
              subGameType: 'TAB1'
            }
          }
        ]
      },
      {
        type: 'HORIZONTAL_LIST',
        enabled: false,
        items: [
          {
            name: 'Tournament',
            buttonText: 'Tournament',
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/banner/images/01182023161748581c.webp',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'TOURNAMENT',
              subGameType: 'TAB1'
            }
          }
        ]
      },
      { type: 'MAIN_VIDEO', enabled: true },
      {
        type: 'YOUTUBE_VIDEOS',
        enabled: true,
        isHorizontal: false,
        items: [
          {
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.ap-south-1.amazonaws.com/banner/images/08082022174253554i.webp',
            videoId: 'JEsdjKuCc8I'
          },
          {
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/banner/images/01182023161748581c.webp',
            videoId: 'hRj3dsWvfOA'
          }
        ]
      },
      {
        type: 'STATIC_BANNERS',
        enabled: true,
        items: [
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-1.webp'
          },
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-2.webp'
          },
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-3.webp'
          },
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-4.webp'
          }
        ]
      },
      { type: 'TOURNEY_BANNERS', enabled: true },
      {
        type: 'STATIC_BANNERS',
        enabled: true,
        items: [
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-5.webp'
          },
          {
            imageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-6.webp'
          }
        ]
      },
      {
        type: 'SOCIAL_MEDIA',
        enabled: true,
        backgroundImageUri: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/banner-7.webp'
      },
      { type: 'TNC', enabled: true }
    ],
    socialMedia: [
      {
        imageUrl: 'https://mobile.pokerbaazi.com/config/assets/social-images/facebook_circle.png',
        key: 'facebook',
        redirectionUrl: 'https://www.facebook.com/NationalPokerSeries',
        title: 'Facebook'
      },
      {
        imageUrl: 'https://mobile.pokerbaazi.com/config/assets/social-images/instagram_circle.png',
        key: 'instagram',
        redirectionUrl: 'https://www.instagram.com/nationalpokerseries',
        title: 'Instagram'
      },
      {
        imageUrl: 'https://mobile.pokerbaazi.com/config/assets/social-images/youtube_circle.png',
        key: 'youtube',
        redirectionUrl: 'https://www.youtube.com/@nationalpokerseries',
        title: 'Youtube'
      }
    ]
  },
  homeLobbyConfig: {
    npsVideoSlider: {
      key: 'NPS_VIDEO_SLIDER',
      title: 'NPS 2023',
      list: [
        {
          name: 'NPS HEROES',
          description: "Advait's Road To Glory",
          buttonText: 'Watch Now',
          videoUrl: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/nps-heros.mp4',
          redirectionType: 'WEBLINK',
          redirectionParams: {
            redirectionUrl: 'https://mobile.pokerbaazi.com/static-web/nps-player-stories.html',
            browserRedirection: 'internal'
          }
        },
        {
          name: 'Highlights',
          description: 'NATIONAL POKER SERIES, 2023',
          buttonText: 'Register Now',
          videoUrl: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/nps-highlights.mp4',
          redirectionType: 'GAMELISTING',
          redirectionParams: {
            gameType: 'TOURNAMENT',
            extraParams: {
              tab: 'TAB4'
            }
          }
        },
        {
          name: 'Podium',
          description: 'NATIONAL POKER SERIES, 2023',
          videoUrl: 'https://mobile.pokerbaazi.com/config/special-series/assets/nps-2023/nps-podium.mp4',
          buttonText: 'Register Now',
          redirectionType: 'GAMELISTING',
          redirectionParams: {
            gameType: 'TOURNAMENT',
            extraParams: {
              tab: 'TAB4'
            }
          }
        }
      ]
    }
  },
  tncList: [
    {
      id: '1',
      title: 'National Poker Series will be live from 29th March, 4PM to 16th April, and will comprise of various Tournaments during the Event.'
    },
    {
      id: '2',
      title: 'All Tournaments will begin promptly at the scheduled time stated in the Tournament Lobby. We reserve the right to delay or cancel a Tournament without prior notice. In case a user is registered and the Tournament gets cancelled, the Buy-in amount will be refunded to the user.'
    },
    {
      id: '3',
      title: 'Seats are assigned at random. Seat changes are not permitted.'
    },
    {
      id: '4',
      title: 'Prizes will be awarded as stated in the Tournament Lobby, except when a deal is made or the Tournament is cancelled.'
    },
    {
      id: '5',
      title: 'The prize structure is dynamic and keeps on changing as more users enter the Tournament until registration has closed and the rebuy and/or add-on period is over. In case of multi-flight Tournaments, prize structure is visible after all the flights/qualifiers have ended.'
    },
    {
      id: '6',
      title: 'If two or more users are eliminated on the same hand, the user with more chips at the start of the hand finishes with a higher rank than a player with fewer chips.'
    },
    {
      id: '7',
      title: 'In order to be eligible to rebuy in a Tournament, a user must have the funds available in their account. Funds currently in play in other games shall not be considered to be available.'
    },
    {
      id: '8',
      title: 'Important information about each Tournament, including the blind structure, length of rounds, rebuy and break information, can be found by selecting the Tournament in the Tournament Lobby. We reserve the right to change the parameters of any Tournament at any time without prior notice.'
    },
    {
      id: '9',
      title: 'Tickets won through a contest, satellite, rewards or any other promotion for a particular tournament cannot be encashed or exchanged for another tournament'
    },
    {
      id: '10',
      title: 'A user can be disqualified from the promotions and their winnings can be blocked if they are found guilty of any misconduct or fraudulent activities including but not limited to multi-accounting, chip dumping etc. or in any manner whatsoever found to be in violation of the PokerBaazi Policies. The final decision on such disqualification shall be with PokerBaazi, in its sole discretion.'
    },
    {
      id: '11',
      title: 'You understand and acknowledge that once a game/Tournament has commenced, not being able to play due to slow internet connections, faulty hardware, internet connection failure, low computer configuration or for some other reason are not attributable to us and the same does not entitle you to refund of the amount you may have paid for participation.'
    },
    {
      id: '12',
      title: 'The NPS Freeroll series will comprise of 2 Freerolls that take place on 27th March, 2023 and 28th March, 2023. Each day, there will be 3 starting flights/qualifiers, with the final taking place the same night. Entry to these tournaments will be free and the top 20 winners from each will receive tickets to 10 NPS Tournaments worth a total of over 50K.'
    },
    {
      id: '13',
      title: 'Freeroll Series will be for:',
      subTitle: [
        { id: '12_1', title: 'SUNDAY SLAMDUNK 60L GTD (RE)' },
        { id: '12_2', title: 'NPS FREEZOUT 15L GTD QUALIFIER 1 (FO)' },
        { id: '12_3', title: '(PLO-6) HIGHROLLER 30L GTD (RE)' },
        { id: '12_4', title: 'VALUE MINE 50L GTD QUALIFIER 3 (RE)' },
        { id: '12_5', title: 'GOLDEN RUSH 1CR GTD QUALIFIER 3 (RE)' },
        { id: '12_6', title: 'MAIN EVENT 3CR GTD QUALIFIER 2 (RE)' },
        { id: '12_7', title: 'MINI MAIN EVENT 75L GTD (RE)' },
        { id: '12_8', title: 'SUNDAY MARATHON 50L GTD (RE)' },
        { id: '12_9', title: 'BIG KNOCKOUT 30L GTD (RE)' },
        { id: '12_10', title: '(7-MAX) BIG SPRINT 25L GTD (RE)' }
      ]
    },
    {
      id: '14',
      title: 'Podium leaderboard winners will be entitled to a non-refundable Vegas package worth',
      subTitle: [
        { id: '13_1', title: 'First Place: Package worth 10L which shall cover free economy class flight from any city in India to Las Vegas, stay for 7 Nights/ 8 Days and tournament entries for the remaining amount.' },
        { id: '13_2', title: 'Second Place: Package worth 7.5L which shall cover free economy class flight from any city in India to Las Vegas, stay for 6 Nights/ 7 Days and tournament entries for the remaining amount.' },
        { id: '13_3', title: 'Third Place: Package worth 2.5L which shall cover free economy class flight from any city in India to Las Vegas, stay for 3 Nights/ 4 Days and tournament entries for the remaining amount.' }
      ]
    },
    {
      id: '15',
      title: 'The amounts payable by PokerBaazi in the Leaderboard Packages set out above shall be subject to deduction of TDS as per applicable rates.',
    },
    {
      id: '16',
      title: 'Any time before 31 March 2024, the winning users can email us at playerrelations@pokerbaazi.com to redeem the Leaderboard Packages provided that they inform us at least one month in advance from the proposed date of travel for booking flight and stays along with a valid Visa for travel to United States. PokerBaazi shall not be liable in the event the winning users fail to redeem the Leaderboard Packages before 31 March 2024.'
    },
    {
      id: '17',
      title: 'After confirmation of the flight and stay bookings, in case the User is not able to travel due to any reason beyond PokerBaazi’s control, the User will be given the option to receive the tournament entry amounts in their PokerBaazi wallet after deduction of TDS as per applicable rates and the flight and stay costs will not be refunded.'
    },
    {
      id: '18',
      title: 'Cost of any other expenses not explicitly set out above shall not be borne by PokerBaazi.'
    },
    {
      id: '19',
      title: 'In case of multi-flight events, if a user qualifies for day 2 from more than one qualifier, the qualification with the highest chip count will be considered and the rest will be cancelled.'
    },
    {
      id: '20',
      title: 'PokerBaazi and the National Poker Series reserves the right to change these terms and conditions without prior notice.'
    },
    {
      id: '21',
      title: 'By taking part in this promotion, you agree to allow PokerBaazi, the National Poker Series and their media partners to share your name, username, images, etc. to social media and third-party media channels.'
    },
    {
      id: '22',
      title: 'By taking part in this promotion, you agree and acknowledge that you shall not indulge in any activity(s) that results in defamation or disparagement of PokerBaazi, in any way, or form.'
    },
    {
      id: '23',
      title: 'You understand and agree that your failure to comply with these terms and conditions shall entitle PokerBaazi to legal remedies under law and equity including but not limited to claims for damages and/or injunction as may be determined by PokerBaazi in its sole discretion.'
    },
    {
      id: '24',
      title: 'You understand and agree that if you win Leaderboard Packages, you may be required by PokerBaazi to participate in promotional activities organized by PokerBaazi, such as providing an interview or a testimonial, with your name, likenesses, images, in such manner as maybe reasonably determined by PokerBaazi and you agree to make yourself available for such Promotional Material. You waive any right to inspect, modify, approve or disapprove the layout, representation, presentation or other aspect of the Promotional Material and understand that such Promotional Material shall unconditionally be the property of PokerBaazi.'
    },
    {
      id: '25',
      title: 'Leaderboard Formula:',
      subTitle: [
        {
          id: '25_1',
          title: 'Points = 10 * [sqrt(A)/sqrt(B)] * [1+log(C+0.25)]',
          hideBullets: true
        },
        {
          id: '25_2',
          title: 'Where A is the number of entrants, B is the place of finish, and C is the buy-in amount.',
          hideBullets: true
        },
        {
          id: '25_3',
          title: 'Podium Leaderboard Formula:',
          hideBullets: true
        },
        {
          id: '25_4',
          title: 'Weightage of Gold medal is 10 Points, Silver is 5 points and that of Bronze is 2 points. In case of multiple users having the same points in the PODIUM Leaderboard, the criteria used to find Leaderboard winners will be:',
          hideBullets: true
        },
        { id: '25_5', title: 'No of gold medals' },
        { id: '25_6', title: 'No of Silver Medals' },
        { id: '25_7', title: 'No of Bronze Medals' },
        { id: '25_8', title: 'No of tournaments cashed' },
        { id: '25_9', title: 'Total Winnings in the series' }
      ]
    },
    {
      id: '26',
      title: 'All Tournaments and the Event is subject to compliance with PokerBaazi’s T&Cs and Privacy Policy.'
    },
  ]
}
