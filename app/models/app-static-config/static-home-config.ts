export const homeConfigDefault = {
  "isNewHomeScreenEnabled": true,
  "theme": {
    "isDarkThemeEnabled": true,
    "darkTheme": {
      "headerStyle": {
        "backgroundColor": "#1C1F29"
      },
      "homeContainerStyle": {
        "backgroundColor": "#0E121F"
      },
      "mainTitleStyle": {
        "color": "#FFF",
        "fontSize": 18,
        "fontFamily": "FiraSans-Medium",
        "marginHorizontal": 16,
        "marginTop": 0
      },
      "subTitleStyle": {
        "color": "#FFF",
        "fontFamily": "FiraSans-Regular",
        "marginHorizontal": 16,
        "fontSize": 14,
        "marginTop": 6,
        "marginBottom": 4
      },
      "redirectionTextStyle": {
        "color": "#FFF",
        "fontSize": 14,
        "fontFamily": "FiraSans-Regular",
        "marginRight": 8
      },
      "redirectionIconStyle": {
        "fill": "#FFF",
        "width": 20
      },
      "redirectionContainerStyle": {
        "marginRight": 22,
        "marginTop": 4,
        "flex": 1,
        "flexDirection": "row",
        "alignItems": "center",
        "justifyContent": "flex-end"
      },
      "buttonTextStyle": {
        "fontSize": 10,
        "color": "#FFF",
        "fontFamily": "FiraSans-Regular",
        "marginTop": 12
      },
      "screenMargin": 16
    },
    "lightTheme": {
      "headerStyle": {
        "backgroundColor": "#FFF",
        "borderBottomWidth": 1
      },
      "homeContainerStyle": {
        "backgroundColor": "#FFF"
      },
      "mainTitleStyle": {
        "color": "#000",
        "fontSize": 18,
        "fontFamily": "FiraSans-Medium",
        "marginHorizontal": 16,
        "marginTop": 0
      },
      "subTitleStyle": {
        "color": "#000",
        "fontFamily": "FiraSans-Regular",
        "marginHorizontal": 16,
        "fontSize": 14,
        "marginTop": 6,
        "marginBottom": 4
      },
      "redirectionTextStyle": {
        "color": "#4D4D4D",
        "fontSize": 14,
        "fontFamily": "FiraSans-Regular",
        "marginRight": 8
      },
      "redirectionIconStyle": {
        "fill": "#000",
        "width": 20
      },
      "redirectionContainerStyle": {
        "marginRight": 22,
        "marginTop": 4,
        "flex": 1,
        "flexDirection": "row",
        "alignItems": "center",
        "justifyContent": "flex-end"
      },
      "buttonTextStyle": {
        "fontSize": 10,
        "color": "#4F4F4F",
        "fontFamily": "FiraSans-Regular",
        "marginTop": 12
      },
      "screenMargin": 16
    },
    "screenMargin": 16
  },
  "sections": [
    {
      "key": "HOW_TO_PLAY",
      "order": 0.9,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 1,
      "itemWidth": 360,
      "itemHeight": 75,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 0,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeHowToPlay",
      "items": []
    },
    {
      "key": "RECENTLY_PLAYED",
      "order": 1,
      "mainTitle": "Recently Played",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "View All",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "GAMELISTING",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "HomeNavigationModal",
            "gameType": "CASH",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 0,
      "itemWidth": 160,
      "itemHeight": 100,
      "itemShadow": true,
      "marginRight": 20,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": null,
      "items": []
    },
    {
      "key": "POPULAR",
      "order": 2,
      "mainTitle": "Popular Real Cash Formats",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "View All",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "SCREEN",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "HomeNavigationModal",
            "gameType": "CASH",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 2,
      "itemWidth": 480,
      "itemHeight": 300,
      "itemBorderRadius": 16,
      "showCustomScrollbar": true,
      "itemShadow": true,
      "marginRight": 16,
      "marginBottom": 12,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homePopularFormats",
      "items": []
    },
    {
      "key": "FREE_GAMES",
      "order": 3,
      "mainTitle": "Free Games",
      "subTitle": "Free entry tournaments and practice games",
      "mainTitleStyle": null,
      "subTitleStyle": {
        "marginTop": 6,
        "marginBottom": 16
      },
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "View All",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "GAMELISTING",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "gameType": "FREEROLL",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 2,
      "itemWidth": 480,
      "itemHeight": 300,
      "itemBorderRadius": 16,
      "itemShadow": true,
      "marginRight": 0,
      "marginBottom": 0,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeFreeGameFormats",
      "items": []
    },
    {
      "key": "SIT_AND_GO",
      "order": 4,
      "mainTitle": "Sit & Go",
      "subTitle": "🏃 Starting Soon",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "View All",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "GAMELISTING",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "gameType": "SIT_AND_GO",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 0,
      "itemWidth": 160,
      "itemHeight": 100,
      "itemShadow": true,
      "marginRight": 20,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": null,
      "items": []
    },
    {
      "key": "MARKETING BANNERS",
      "order": 5,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "itemsPerRow": 0,
      "itemWidth": 300,
      "itemHeight": 83,
      "itemShadow": true,
      "marginRight": 20,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeLobbyBannerss",
      "items": []
    },
    {
      "key": "FUN",
      "order": 6,
      "mainTitle": "Fun Formats",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "itemsPerRow": 0,
      "itemWidth": 140,
      "itemHeight": 100,
      "itemShadow": true,
      "showCustomScrollbar": true,
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeFunFormats",
      "items": []
    },
    {
      "key": "SPECIAL",
      "order": 7,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 1,
      "itemWidth": 1320,
      "itemHeight": 1928,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeSpecialHighlight",
      "items": []
    },
    {
      "key": "TINY_CAROUSEL",
      "order": 8,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {}
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 2,
      "itemWidth": 66,
      "itemHeight": 72,
      "itemShadow": false,
      "marginRight": 16,
      "marginBottom": 0,
      "showTitle": true,
      "buttonTextStyle": null,
      "itemsKey": "homeTinyCarousel",
      "items": []
    },
    {
      "key": "SPECIAL2",
      "order": 9,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 1,
      "itemWidth": 1320,
      "itemHeight": 1928,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeSpecialHighlight2",
      "items": []
    },
    {
      "key": "SPECIAL3",
      "order": 10,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 1,
      "itemWidth": 1320,
      "itemHeight": 1928,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeSpecialHighlight3",
      "items": []
    },
    {
      "key": "FEATURED",
      "order": 11,
      "mainTitle": "This Week's Featured Events",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 0,
      "itemWidth": 100,
      "itemHeight": 140,
      "itemShadow": true,
      "marginRight": 12,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeFeatured",
      "items": []
    },
    {
      "key": "OFFERS",
      "order": 12,
      "mainTitle": "Offers For You",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "itemsPerRow": 0,
      "itemWidth": 140,
      "itemHeight": 160,
      "itemShadow": true,
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeOffers",
      "items": []
    },
    {
      "key": "VIDEOS",
      "order": 13,
      "mainTitle": "Watch, Learn & Get Entertained",
      "subTitle": "",
      "mainTitleStyle": {
        "fontSize": 18,
        "fontFamily": "FiraSans-Medium",
        "marginHorizontal": 16,
        "marginTop": 0
      },
      "subTitleStyle": {
        "fontFamily": "FiraSans-Regular",
        "marginHorizontal": 16,
        "fontSize": 12,
        "marginTop": 6,
        "marginBottom": 6
      },
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "More",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "WEBLINK",
          "redirectionParams": {
            "browserHeaderName": "PokerBaazi Videos",
            "redirectionUrl": "https://www.youtube.com/c/Pokerbaazigames/videos",
            "browserRedirection": "internal",
            "extraParams": {
              "showHeader": true,
              "fullBrowser": false,
              "headerColor": "#000"
            }
          }
        }
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 0,
      "itemWidth": 280,
      "itemHeight": 240,
      "itemShadow": false,
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeVideos",
      "items": []
    },
    {
      "key": "LEARN_VIDEOS",
      "order": 14,
      "newUserOrder": 3.5,
      "mainTitle": "📖 Learn Poker",
      "subTitle": "Powered By Poker School",
      "mainTitleStyle": null,
      "subTitleStyle": {
        "marginBottom": 6
      },
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "More",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "WEBLINK",
          "redirectionParams": {
            "browserHeaderName": "PokerBaazi Videos",
            "redirectionUrl": "https://www.youtube.com/c/Pokerbaazigames/videos",
            "browserRedirection": "internal",
            "extraParams": {
              "showHeader": true,
              "fullBrowser": false,
              "headerColor": "#000"
            }
          }
        }
      },
      "isHorizontal": true,
      "showCustomScrollbar": true,
      "itemsPerRow": 0,
      "itemWidth": 240,
      "itemHeight": 135,
      "itemShadow": false,
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeLearnVideos",
      "items": []
    },
    {
      "key": "ALL_GAMES",
      "order": 15,
      "mainTitle": "All Game Categories",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "View All",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "SCREEN",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "HomeCashGames",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 2,
      "itemWidth": 160,
      "itemHeight": 40,
      "itemShadow": true,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeAllGames",
      "items": []
    },
    {
      "key": "TRUSTED",
      "order": 16,
      "mainTitle": "",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 1,
      "itemWidth": 375,
      "itemHeight": 150,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeFooterImage",
      "items": []
    },
    {
      "key": "SOCIAL",
      "order": 17,
      "mainTitle": "Follow Us",
      "subTitle": "",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": false,
      "itemsPerRow": 5,
      "forceDimensionsOverride": true,
      "itemWidth": 42,
      "itemHeight": 42,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": true,
      "buttonTextStyle": null,
      "itemsKey": "homeSocialIcons",
      "items": []
    },
    {
      "key": "COPYRIGHT",
      "order": 18,
      "mainTitle": "Copyright © 2014-2022, Baazi Games",
      "subTitle": "",
      "mainTitleStyle": {
        "fontSize": 14,
        "marginLeft": 16,
        "fontFamily": "FiraSans-Regular",
        "color": "#767676"
      },
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": false,
        "redirectionText": "",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "",
          "redirectionParams": {
            "browserHeaderName": "",
            "redirectionUrl": "",
            "browserRedirection": "",
            "extraParams": {}
          }
        }
      },
      "isHorizontal": true,
      "itemsPerRow": 0,
      "itemWidth": 42,
      "itemHeight": 42,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": null,
      "items": []
    }
  ]
}
