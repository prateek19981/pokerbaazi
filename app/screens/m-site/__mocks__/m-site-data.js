import { colors } from "@theme"

export const MSiteData = {
  sections: [
    {
      key: 'HEADER_BANNER',
      order: 10,
      isCarousel: false,
      headerBannerContainerStyle: {
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        marginTop: -1,
      },
      imageResizeMode: 'cover',
      activeOpacity: 1,
      headerBannerUri: 'https://devbaazi.alphabetabox.com/banner/images/01302024131703638t.webp',
      headerBannerRatio: 0.800,
      sectionRedirection: {
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'HomeCashGames',
        },
      },
    },
    {
      key: 'MAIN_TEXT',
      header: null,
      footer: null,
      containerStyle: {
        backgroundColor: colors.palette.whiteFF,
      },
      body: {
        bodyText: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker',
        bodyImage: null,
        bodyTextContainerStyle: {
          // paddingHorizontal: 15,
          // paddingTop: 35,
          // paddingBottom: 10,
        },
        bodyTextStyle: {
          // fontSize: 14,
          // color: colors.palette.black80,
        },
        bodyListContainerStyle: null,
        bodyListItemStyle: null,
        bodyListRightComponent: null,
        bodyListLeftComponent: null,
      },
      sectionRedirection: null,
    },
    {
      key: 'VIDEO_TAB',
      thumbnailUrl: 'https://mobile.alphabetabox.com/config/assets/ofc/ofc-htp-video-thumb.webp',
      videoStyle: {
        container: {
          backgroundColor: colors.palette.whiteFF
        },
        videoImage: {
        },
      },
      sectionRedirection: {
        redirectionType: "WEBLINK",
        redirectionParams: {
          redirectionUrl: "https://www.youtube.com/embed/3GtoA4meB0g?si=51i8Ts4_GNOJqqo7",
          browserRedirection: "internal",
          showHeader: true,
          headerColor: colors.palette.blueF62,
          browserHeaderName: "Splash the POT"
        }
      }
    },
    {
      key: 'INFO_TABS',
      containerStyle: {
        backgroundColor: colors.palette.blueF4,
      },
      header: {
        headerText: 'How Splash the POT is beneficial?',
        headerTextContainerStyle: {
          marginHorizontal: 15,
          marginTop: 30,
          marginBottom: 20,
        },
        headerTextStyle: {
          color: colors.palette.black212,
        },
        headerRightComponent: null,
        headerLeftComponent: null,
        sectionRedirection: null,
      },
      footer: null,
      body: {
        bodyImage: null,
        bodyListContainerStyle: {
          flex: 1,
          alignItems: 'center',
          paddingBottom: 30,
        },
        bodyListItemStyle: {
          flexDirection: 'row',
          backgroundColor: colors.palette.white,
          alignItems: 'center',
          height: 80,
          width: 360,
          marginVertical: 5,
          opacity: 0.9,
          borderRadius: 20,
          paddingRight: 100
        },
        bodyTextContainerStyle: {
          width: 280,
          height: 56,
          alignItem: 'center',
          justifyContent: 'center',
          padding: 3,
        },
        bodyTextStyle: {
          fontSize: 14,
          fontWeight: '500',
        },
      },
      itemsKey: 'mSiteInfoTab',
      itemTextContainerStyle: {
      },
      items: [
        {
          key: 'INFO_TAB_1',
          itemText: 'Lorem Ipsum is simply dummy text of the printing and',
          itemLeftComponent: {
            imageSection: {
              imageUrl: 'https://png.pngtree.com/png-clipart/20210527/ourmid/pngtree-gold-coins-png-png-image_3360428.jpg',
              imageStyle: {},
            },
            itemLeftComponentContainerStyle: {
              width: 56,
              height: 56,
              marginHorizontal: 15,
              marginVertical: 3,
              borderRadius: 8,
              backgroundColor: colors.palette.purpleCEC,
            },
            sectionRedirection: null,
          },
          itemRightComponent: null,
          sectionRedirection: {
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'HomeCashGames',
            },
          },
        },
        {
          key: 'INFO_TAB_2',
          itemText: 'Lorem Ipsum is simply dummy text of the printing and',
          itemLeftComponent: {
            imageSection: {
              imageUrl: 'https://png.pngtree.com/png-clipart/20210527/ourmid/pngtree-gold-coins-png-png-image_3360428.jpg',
              imageStyle: {},
            },
            itemLeftComponentContainerStyle: {
              width: 56,
              height: 56,
              marginHorizontal: 15,
              marginVertical: 3,
              borderRadius: 8,
              backgroundColor: colors.palette.purpleCEC,
            },
            sectionRedirection: null
          },
          itemRightComponent: null,
          sectionRedirection: {
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'HomeCashGames',
            },
          },
        },
        {
          key: 'INFO_TAB_3',
          itemText: 'Lorem Ipsum is simply dummy text of the printing and',
          itemLeftComponent: {
            imageSection: {
              imageUrl: 'https://img.lovepik.com/element/40116/9419.png_1200.png',
              imageStyle: {},
            },
            itemLeftComponentContainerStyle: {
              width: 56,
              height: 56,
              marginHorizontal: 15,
              marginVertical: 3,
              borderRadius: 8,
              backgroundColor: colors.palette.purpleCEC,
            },
            sectionRedirection: null
          },
          itemRightComponent: null,
          sectionRedirection: {
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'HomeCashGames',
            },
          },
        },
        {
          key: 'INFO_TAB_4',
          itemText: 'Lorem Ipsum is simply dummy text of the printing and',
          itemLeftComponent: {
            imageSection: {
              imageUrl: 'https://img.lovepik.com/element/40116/9419.png_1200.png',
              imageStyle: {},
            },
            itemLeftComponentContainerStyle: {
              width: 56,
              height: 56,
              marginHorizontal: 15,
              marginVertical: 3,
              borderRadius: 8,
              backgroundColor: colors.palette.purpleCEC,
            },
            sectionRedirection: null
          },
          itemRightComponent: null,
          sectionRedirection: {
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'HomeCashGames',
            },
          },
        },
      ],
    },
    {
      key: 'MORE_INFO',
      itemsKey: 'mSiteMoreInfo',
      containerStyle: {
        flex: 1,
      },
      header: {
        headerText: 'More Information',
        headerTextContainerStyle: {
          marginHorizontal: 15,
          marginTop: 40,
          marginBottom: 20,
        },
        headerTextStyle: {
        },
        headerRightComponent: null,
        headerLeftComponent: null,
        sectionRedirection: null
      },
      body: {
        bodyImage: null,
        bodyListContainerStyle: {
          flex: 1,
        },
        bodyListItemStyle: {
          paddingVertical: 10,
          paddingHorizontal: 15,
          borderWidth: 1,
          borderRadius: 16,
          marginHorizontal: 15,
          marginVertical: 5,
          borderColor: colors.palette.grayD1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        bodyTextContainerStyle: null,
        bodyTextStyle: {
          fontSize: 15,
          fontWeight: '500',
          color: colors.palette.black80,
        },
      },
      itemTextContainerStyle: {
        paddingLeft: 15
      },
      items: [
        {
          key: 'faq',
          itemText: 'Frequently Asked Questions',
          itemLeftComponent: {
            imageSection: null,
            itemLeftComponentContainerStyle: {
              imageSection: null,
              width: 32,
              height: 32,
              backgroundColor: colors.palette.black00,
              opacity: 0.08,
              borderRadius: 10,
            },
            sectionRedirection: null
          },
          itemRightComponent: {
            icon: {
              iconName: 'ios-arrow-forward',
              iconStyle: {},
            },
            sectionRedirection: null
          },
          sectionRedirection: {
            redirectionType: 'EXIT',
            redirectionParams: {
              redirectionUrl: '',
            },
          },
        },
        {
          key: 'termsAndCondition',
          itemText: 'Terms And Condition',
          itemLeftComponent: {
            imageSection: null,
            itemLeftComponentContainerStyle: {
              width: 32,
              height: 32,
              backgroundColor: colors.palette.black00,
              opacity: 0.08,
              borderRadius: 10,
              borderWidth: 1,
            },
            sectionRedirection: null
          },
          itemRightComponent: {
            icon: {
              iconName: 'ios-arrow-forward',
              iconStyle: {},
            },
            sectionRedirection: null
          },
          sectionRedirection: {
            redirectionType: 'EXIT',
            redirectionParams: {
              redirectionUrl: '',
            },
          },
        },
      ],
    },
    // {
    //   key: 'PROMO_IMAGE',
    //   header: null,
    //   footer: null,
    //   containerStyle: {
    //     backgroundColor: colors.palette.whiteFF,
    //   },
    //   body: {
    //     bodyText: null,
    //     bodyImage: {
    //       imageUri: "https://mobile.alphabetabox.com/config/assets/ofc/ofc-fantasy-htp.webp",
    //       imageRatio: 1.8,
    //       imageStyle: {}
    //     },
    //     bodyListContainerStyle: null,
    //     bodyListItemStyle: null,
    //     bodyListRightComponent: null,
    //     bodyListLeftComponent: null,
    //   },
    //   sectionRedirection: null,
    // },
  ],
}

export const MSiteTheme = {
  theme: {
    sectionMargin: 16,
    containerStyle: {
      backgroundColor: colors.palette.whiteFF
    },
    scrollableHeaderBackgroundStyle: {
      backgroundColor: colors.palette.black00
    },
    backButtonColor: colors.palette.whiteFF,
    floatingButton: {
      title: 'Cash Lobby',
      iconName: 'header-back',
      iconSize: 24,
      iconColor: colors.palette.blueF62,
      floatingActionContainerStyle: {
        backgroundColor: colors.palette.blueF62,
        borderColor: colors.palette.greyFF3,
      },
      playNowTextStyle: {
        color: colors.palette.whiteFF,
      },
      redirectionIconStyle: {
        backgroundColor: colors.palette.whiteFF,
      },
      sectionRedirection: {
        redirectionType: 'SCREEN',
        redirectionParams: {
          redirectionUrl: 'HomeCashGames',
        },
      },
    },
  }
}
