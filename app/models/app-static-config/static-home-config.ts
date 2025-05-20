export const homeConfig = {
  minOnlinePLayerCountToShow: 100,
  maxTimesBannerShouldShow: 3,
  sections: [
    {
      activeOpacity: 0.96,
      isCarousel: true,
      isHorizontal: false,
      itemHeight: 869,
      itemShadow: false,
      itemWidth: 1125,
      items: [],
      itemsKey: 'homeLobbyBanners',
      key: 'HOME_BANNERS',
      marginBottom: 16,
      marginLeft: 0,
      marginRight: 0,
      order: 10,
      screenMargin: 0,
      sectionStyle: {
        marginBottom: 0,
        paddingVertical: 0
      },
      touchableType: 'opacity'
    },
    { key: 'AIC_STRIP', order: 15 },
    {
      buttonTextStyle: null,
      force: true,
      isTabView: true,
      itemShadow: false,
      items: [
        {
          isTabItem: true,
          itemHeight: 212,
          itemWidth: 156,
          items: [],
          itemsKey: 'homePopularFormats',
          itemsPerColumn: 2,
          itemsPerRow: 2,
          key: 'HOME_POPULAR_FORMATS',
          mainTitle: 'Popular',
          marginBottom: 16,
          marginLeft: 16,
          marginRight: 0,
          order: 0
        },
        {
          isTabItem: true,
          itemHeight: 212,
          itemWidth: 156,
          items: [],
          itemsKey: 'homeFunFormats',
          itemsPerColumn: 2,
          itemsPerRow: 2,
          key: 'HOME_FUN_FORMATS',
          mainTitle: 'Quick & Fun',
          marginBottom: 16,
          marginLeft: 16,
          marginRight: 0,
          order: 1
        },
        {
          isTabItem: true,
          itemHeight: 212,
          itemWidth: 156,
          items: [],
          itemsKey: 'homeFreeGameFormats',
          itemsPerColumn: 2,
          itemsPerRow: 2,
          key: 'HOME_FREE_FORMATS',
          mainTitle: 'Free Games',
          marginBottom: 16,
          marginLeft: 16,
          marginRight: 0,
          order: 2
        }
      ],
      itemsPerRow: 2,
      key: 'HOME_POKER_FORMATS',
      mainTitle: 'Let\'s Explore',
      mainTitleStyle: {
        color: '#ACADAE',
        fontSize: 18,
        fontWeight: '500'
      },
      marginBottom: 16,
      marginRight: 0,
      order: 20,
      sectionHeight: 612,
      sectionRedirection: {
        deeplinkParams: {
          redirectionParams: {
            redirectionUrl: 'HomeNavigationModal'
          },
          redirectionType: 'MODAL'
        },
        redirectionAvailable: true,
        redirectionContainerStyle: null,
        redirectionText: 'View All',
        redirectionTextStyle: null
      },
      sectionStyle: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 16
      },
      showPlotlineWidgetOnBottom: true,
      showPlotlineWidgetOnTop: true,
      showTitle: false,
      subTitle: 'Poker Formats',
      subTitleStyle: {
        color: '#727577',
        fontSize: 32,
        fontWeight: '700'
      }
    },
    { key: 'AIC_TILE', order: 25 },
    {
      force: true,
      key: 'UPDATE_USERNAME',
      order: 30
    },
    {
      key: 'PSL_WIDGET',
      sectionStyle: {
        marginVertical: 20,
        marginHorizontal: 16
      },
      order: 44,
    },
    {
      force: true,
      isHorizontal: true,
      itemHeight: 100,
      itemWidth: 160,
      key: 'RECENTLY_PLAYED',
      mainTitle: 'Recently Played',
      marginBottom: 16,
      marginRight: 20,
      minSessions: 2,
      order: 40,
      sectionRedirection: {
        deeplinkParams: {
          redirectionParams: {
            gameType: 'CASH'
          },
          redirectionType: 'GAMELISTING'
        },
        redirectionAvailable: true,
        redirectionText: 'View All'
      },
      showCustomScrollbar: true
    },
    {
      isCarousel: true,
      isHorizontal: false,
      itemHeight: 201,
      itemWidth: 295,
      itemsKey: 'homeHighlightFeature1',
      key: 'HOME_FEATURED_HIGHLIGHT_1',
      mainTitle: 'Introducing Refer a Friend 2.0',
      subTitle: 'Get your gang to the tables',
      marginLeft: 0,
      marginRight: 0,
      order: 45,
      paginationActiveDotStyle: {
        backgroundColor: '#041b67'
      },
      paginationContainerStyle: {
        bottom: 8
      },
      paginationInActiveDotStyle: {
        backgroundColor: '#D3D3D4',
        borderColor: '#00000000',
        borderWidth: 0
      },
      sectionStyle: {
        backgroundColor: '#FFFFFF',
        marginBottom: 0,
        paddingVertical: 16
      },
      subTitleStyle: {
        color: '#7A7C7D',
        marginBottom: 12
      }
    },
    {
      key: 'MISSIONS',
      mainTitle: 'Task Reward',
      order: 50,
      sectionRedirection: {
        deeplinkParams: {
          redirectionParams: {
            redirectionUrl: 'Missions'
          },
          redirectionType: 'SCREEN'
        },
        redirectionAvailable: true,
        redirectionText: 'View All'
      }
    },
    {
      force: true,
      key: 'PERSONALISED_TARGET',
      mainTitle: 'Personalised Target',
      order: 60
    },
    {
      key: 'OFC_MISSIONS',
      mainTitle: 'OFP Rewards',
      order: 65,
      titleImageStyle: {
        height: 50,
        marginLeft: 16,
        marginRight: -16,
        width: 50
      },
      titleImageUrl: 'https://mobile.pokerbaazi.com/config/assets/ofc/ofc_pineapple_logo.webp'
    },
    {
      itemHeight: 100,
      itemWidth: 328,
      itemsKey: 'homeKyc',
      key: 'KYC',
      mainTitle: '',
      order: 70,
      sectionStyle: {
        backgroundColor: '#F7F7F7',
        paddingVertical: 16
      }
    },
    {
      isHorizontal: true,
      itemHeight: 107,
      itemWidth: 295,
      itemsKey: 'homeUpcomingTournaments',
      key: 'UPCOMING_TOURNAMENTS',
      mainTitle: 'Upcoming Tournaments',
      marginBottom: 16,
      marginLeft: 0,
      marginRight: 16,
      order: 80,
      sectionStyle: {
        backgroundColor: '#F7F7F7',
        marginBottom: 0,
        paddingVertical: 16
      }
    },
    {
      isCarousel: true,
      isHorizontal: false,
      itemHeight: 233,
      itemWidth: 295,
      itemsKey: 'homePokerShots',
      key: 'POKER_SHOTS',
      mainTitle: 'My Career',
      marginLeft: 0,
      marginRight: 0,
      order: 100,
      paginationActiveDotStyle: {
        backgroundColor: '#041b67'
      },
      paginationContainerStyle: {
        bottom: 18
      },
      paginationInActiveDotStyle: {
        backgroundColor: '#D3D3D4',
        borderColor: '#00000000',
        borderWidth: 0
      },
      sectionStyle: {
        backgroundColor: '#FFFFFF',
        marginBottom: 0,
        paddingVertical: 16
      },
      subTitle: 'Review your performance & Dive into comprehensive insights',
      subTitleStyle: {
        color: '#7A7C7D',
        marginBottom: 12
      }
    },
    {
      force: true,
      key: 'LEADERBOARDS',
      mainTitle: 'Leaderboards',
      minSessions: 2,
      order: 110,
      subTitle: 'Dive into leaderboards and secure big wins'
    },
    {
      itemHeight: 364,
      itemWidth: 1125,
      itemsKey: 'homePrivateTable',
      key: 'PRIVATE_TABLE',
      order: 120
    },
    {
      itemHeight: 36,
      itemWidth: 160,
      itemsContainerStyle: {
        flexDirection: 'row',
        flexWrap: 'wrap'
      },
      itemsKey: 'homeAllGames',
      itemsPerRow: 2,
      key: 'ALL_GAMES',
      mainTitle: 'All Game Categories',
      mainTitleStyle: {
        marginBottom: 10,
        marginTop: 16
      },
      marginBottom: 3,
      marginTop: 6,
      order: 130
    },
    {
      activeOpacity: 0.96,
      itemHeight: 1220,
      itemShadow: false,
      itemWidth: 1440,
      itemsKey: 'homeFooterImage',
      key: 'TRUSTED',
      order: 140,
      touchableType: 'opacity'
    },
    {
      forceDimensionsOverride: true,
      isHorizontal: true,
      itemHeight: 42,
      itemShadow: false,
      itemWidth: 42,
      itemsKey: 'homeSocialIcons',
      itemsPerRow: 5,
      key: 'SOCIAL',
      mainTitle: 'Follow Us',
      marginBottom: 16,
      marginLeft: 0,
      marginRight: 16,
      order: 150,
      showCustomScrollbar: false
    },
    {
      key: 'COPYRIGHT',
      mainTitle: 'Copyright © 2014-2024, Baazi Games',
      mainTitleStyle: {
        color: '#767676',
        fontSize: 14,
        marginLeft: 16
      },
      order: 160
    }
  ],
  theme: {
    darkTheme: {},
    isDarkThemeEnabled: true,
    lightTheme: {
      buttonTextStyle: {
        color: '#4F4F4F',
        fontSize: 10,
        marginTop: 12
      },
      headerStyle: {
        backgroundColor: '#FFF',
        borderBottomWidth: 1
      },
      homeContainerStyle: {
        backgroundColor: '#FFF'
      },
      mainTitleStyle: {
        color: '#041B67',
        fontSize: 18,
        fontWeight: '600',
        marginHorizontal: 16
      },
      redirectionContainerStyle: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginRight: 22,
        marginTop: 4
      },
      redirectionIconStyle: {
        fill: '#000',
        width: 20
      },
      redirectionTextStyle: {
        color: '#041b67',
        fontSize: 14,
        marginRight: 8
      },
      screenMargin: 16,
      subTitleStyle: {
        color: '#7A7C7D',
        fontSize: 12,
        marginHorizontal: 16,
        marginTop: 6
      }
    },
    screenMargin: 16
  }
}
