export const specialSeriesConfig = {
  specialSeriesEnabled: true,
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
              subGameType: 'TAB1',
            },
          },
        ],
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
              subGameType: 'TAB1',
            },
          },
        ],
      },
      {
        type: 'MAIN_VIDEO',
        enabled: true,
      },
      {
        type: 'YOUTUBE_VIDEOS',
        enabled: true,
        isHorizontal: false,
        items: [
          {
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.ap-south-1.amazonaws.com/banner/images/08082022174253554i.webp',
            videoId: 'JEsdjKuCc8I',
          },
          {
            imageUri: 'https://pb-3-0-baazi-upload-qa.s3.amazonaws.com/banner/images/01182023161748581c.webp',
            videoId: 'hRj3dsWvfOA',
          },
        ],
      },
      {
        type: 'STATIC_BANNERS',
        enabled: true,
        items: [
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-1.webp' },
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-2.webp' },
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-3.webp' },
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-4.webp' },
        ]
      },
      {
        type: 'TOURNEY_BANNERS',
        enabled: true,
      },
      {
        type: 'STATIC_BANNERS',
        enabled: true,
        items: [
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-5.webp' },
          { imageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-6.webp' },
        ]
      },
      {
        type: 'SOCIAL_MEDIA',
        enabled: true,
        backgroundImageUri: 'https://mobile.alphabetabox.com/config/assets/nps-2023/banner-7.webp'
      },
      {
        type: 'TNC',
        enabled: true,
      },
    ],
    socialMedia: [
      {
        imageUrl: 'https://mobile.alphabetabox.com/config/assets/social-images/facebook_circle.png',
        key: 'facebook',
        redirectionUrl: 'https://www.facebook.com/NationalPokerSeries',
        title: 'Facebook',
      },
      {
        imageUrl: 'https://mobile.alphabetabox.com/config/assets/social-images/instagram_circle.png',
        key: 'instagram',
        redirectionUrl: 'https://www.instagram.com/nationalpokerseries',
        title: 'Instagram',
      },
      {
        imageUrl: 'https://mobile.alphabetabox.com/config/assets/social-images/youtube_circle.png',
        key: 'youtube',
        redirectionUrl: 'https://www.youtube.com/@nationalpokerseries',
        title: 'Youtube',
      },
    ],
  },
  homeLobbyConfig: {
    npsVideoSlider: {
      key: 'NPS_VIDEO_SLIDER',
      title: 'NPS 2023',
      list: [
        {
          name: 'NPS HEROES',
          description: `Advait's Road To Glory`,
          buttonText: 'Watch Now',
          videoUrl: 'https://mobile.alphabetabox.com/config/assets/nps-2023/nps-heros.mp4',
          redirectionType: 'WEBLINK',
          redirectionParams: {
            redirectionUrl: 'https://mobile.pokerbaazi.com/static-web/nps-player-stories.html',
            browserRedirection: 'internal',
          },
        },
        {
          name: 'Highlights',
          description: 'NATIONAL POKER SERIES, 2023',
          buttonText: 'Register Now',
          videoUrl: 'https://mobile.alphabetabox.com/config/assets/nps-2023/nps-highlights.mp4',
          redirectionType: 'GAMELISTING',
          redirectionParams: {
            gameType: 'TOURNAMENT',
            extraParams: {
              tab: 'TAB4'
            }
          },
        },
        {
          name: 'Podium',
          description: 'NATIONAL POKER SERIES, 2023',
          videoUrl: 'https://mobile.alphabetabox.com/config/assets/nps-2023/nps-podium.mp4',
          buttonText: 'Register Now',
          redirectionType: 'GAMELISTING',
          redirectionParams: {
            gameType: 'TOURNAMENT',
            extraParams: {
              tab: 'TAB4'
            }
          },
        }
      ]
    }
  }
}
