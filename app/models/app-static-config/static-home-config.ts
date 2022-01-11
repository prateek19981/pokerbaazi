export const homeConfigDefault = {
  "isNewHomeScreenEnabled": false,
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
      "key": "TINY_CAROUSEL",
      "order": 0,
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
      "itemsPerRow": 2,
      "itemWidth": 94,
      "itemHeight": 102,
      "itemShadow": false,
      "marginRight": 16,
      "marginBottom": 0,
      "showTitle": true,
      "buttonTextStyle": null,
      "itemsKey": "tinyCarouselNew",
      "items": []
    },
    {
      "key": "POPULAR",
      "order": 0,
      "mainTitle": "Popular Formatss",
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
      "itemWidth": 160,
      "itemHeight": 100,
      "itemShadow": true,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homePopularFormats",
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
      "order": 2,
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
      "itemWidth": 290,
      "itemHeight": 70,
      "itemShadow": true,
      "marginRight": 20,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeLobbyBanners",
      "items": []
    },
    {
      "key": "FUN",
      "order": 3,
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
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeFunFormats",
      "items": []
    },
    {
      "key": "SPECIAL",
      "order": 4,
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
      "itemWidth": 330,
      "itemHeight": 400,
      "itemShadow": false,
      "marginRight": 0,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeSpecialHighlight",
      "items": []
    },
    {
      "key": "FEATURED",
      "order": 5,
      "mainTitle": "This Week's Featured",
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
      "order": 6,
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
      "key": "ALL_GAMES",
      "order": 7,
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
      "key": "BAAZI_STORE",
      "order": 3,
      "mainTitle": "Exclusive Gaming Merchandise",
      "subTitle": "Shop now on Baazi Store",
      "mainTitleStyle": null,
      "subTitleStyle": null,
      "sectionRedirection": {
        "redirectionAvailable": true,
        "redirectionText": "Full Collection",
        "redirectionTextStyle": null,
        "redirectionContainerStyle": null,
        "deeplinkParams": {
          "redirectionType": "WEBLINK",
          "redirectionParams": {
            "browserHeaderName": "Baazi Store",
            "redirectionUrl": "https://www.baazistore.com",
            "browserRedirection": "internal",
            "extraParams": {
              "showHeader": true
            }
          }
        }
      },
      "isHorizontal": true,
      "itemsPerRow": 0,
      "itemWidth": 140,
      "itemHeight": 200,
      "itemShadow": true,
      "marginRight": 16,
      "marginBottom": 16,
      "showTitle": false,
      "buttonTextStyle": null,
      "itemsKey": "homeBaaziStore",
      "items": []
    },
    {
      "key": "TRUSTED",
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
      "order": 9,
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
      "order": 10,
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
