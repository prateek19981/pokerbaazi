import { config } from '@config'

export const APP_STATIC_IMAGE_URL = config.STATIC_IMAGE_CONFIG_BASE_URL

export const lobbyDrawerIngressConfig = {
  ingressText: 'National Poker Series 2025',
  ingressIcon: 'nps_new_logo'
}

export const popupModalConfig = {
  lottie: 'NPSBottomSheet',
  lottieAspectRatio: 360 / 525,
  buttonColor: '#E9C372',
  buttonTextColor: '#212427'
}

export const winnersConfig = {
  WinnerScreen: {
    tournamentType: 'nps',
    tournamentTitle: 'NPS Winners 2025',
    tournamentName: 'ALL EVENTS 2025',
    screenBackgroundImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-bg.webp`,
    header: {
      title: ''
    },
    topSection: {
      logo: {
        logoImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-logo.webp`,
        logoStyles: {
          height: 99,
          width: 80
        }
      },
      titleImages: {
        championImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-champion-text.webp`,
        medallistImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-medallists-text.webp`,
        summaryImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-summary-text.webp`,
        prizeImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-prize-text.webp`
      },
      arrowImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-title-arrow.webp`
    },
    carousel: {
      cardBackgroundImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-card-bg.webp`,
      statsCard: {
        cardBackgroundColor: '#00000052',
        cardBorderColor: '#E9C3728F',
        titleTextColor: '#E9C372',
        subTitleTextColor: '#E9C372'
      },
      share: {
        icon: 'line-share',
        iconColor: '#FFFFFF',
        iconbackgroundColor: '#0000007A',
        screenshotName: 'nps-2025',
        shareMessage: 'Only the fearless taste true glory. 🏆\n__NAME__ won a whopping amount of ₹__AMOUNT__ in India\'s biggest tournament series: National Poker Series 🇮🇳 2025, hosted on PokerBaazi.\n\nJoin the action!\nDownload the app: __LINK__'
      },
      lastCardAvatarImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-last-avatar.webp`,
      lastCardDataImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-last-card-image.webp`,
      avatar: {
        borderColor: '#E9C372',
        titleColor: '#E9C372',
        subtitleColor: '#BDBDBE',
        addressIcon: 'location-icon',
        addressTextColor: '#BDBDBE'
      },
      dividerImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-seperator.webp`,
      winningAmountContainerBackground: `${APP_STATIC_IMAGE_URL}/assets/digital-cabinet/won-bg.webp`,
      winningAmountTextColor: '#E9C372',
      paginationDot: {
        dotsColor: '#2F1C01'
      },
      actionButtons: {
        primaryCTA: {
          text: 'View Profile',
          backgroundColor: '',
          textColor: '#E9C372'
        },
        secondaryCTA: {
          text: 'Final Table',
          backgroundColor: '#E9C372',
          textColor: '#212427'
        }
      }
    },
    viewAll: {
      text: 'View All Events',
      textColor: '#D3D3D4',
      icon: 'more-arrow'
    }
  }
}

export const finalTableConfig = {
  FinalTableScreen: {
    screenBackgroundImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-bg.webp`,
    header: {
      title: 'Final Table'
    },
    topSection: {
      arrowImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-title-arrow.webp`,
      title: '',
      subTtitle: '',
      titleTextColor: '#F7D955'
    },
    card: {
      badges: {
        first: `${APP_STATIC_IMAGE_URL}/assets/nps/gold-medal.webp`,
        second: `${APP_STATIC_IMAGE_URL}/assets/nps/silver-medal.webp`,
        third: `${APP_STATIC_IMAGE_URL}/assets/nps/bronze-medal.webp`
      },
      rings: {
        first: `${APP_STATIC_IMAGE_URL}/assets/avatar-rings/gold-ring.webp`,
        second: `${APP_STATIC_IMAGE_URL}/assets/avatar-rings/silver-ring.webp`,
        third: `${APP_STATIC_IMAGE_URL}/assets/avatar-rings/bronze-ring.webp`
      },
      arrowIcon: {
        icon: 'more-arrow',
        iconColor: '#909293'
      },
      containerBackgroundColor: '#000',
      containerBorderColor: '#D3D3D44D',
      titleTextColor: '#FFF',
      subTtitleTextColor: '#909293',
      amountContainer: {
        textColor: '#FFF',
        cashIamge: `${APP_STATIC_IMAGE_URL}/assets/wpt/cash.webp`
      },
      dealImage: `${APP_STATIC_IMAGE_URL}/assets/nps/deal.webp`
    }
  }
}

export const allEventsConfig = {
  AllEventsScreen: {
    screenBackgroundImage: `${APP_STATIC_IMAGE_URL}/assets/nps-post-winners/nps-winner-bg.webp`,
    header: {
      title: 'NPS Events 2025'
    },
    card: {
      containerBackgroundColor: '#B68E4A14',
      containerBorderColor: '#B68E4A1F',
      collapseIcon: {
        icon: 'more-arrow',
        iconColor: '#909293'
      },
      title: {
        primaryTextColor: '#F7D955',
        secondaryTextColor: '#FFF'
      },
      cardItem: {
        containerBackgroundColor: '#000',
        containerBorderColor: '#D3D3D44D',
        titleTextColor: '#FFF',
        subTitleTextColor: '#FFF',
        cashIamge: `${APP_STATIC_IMAGE_URL}/assets/wpt/cash.webp`,
        timeTextColor: '#7A7C7D'
      }
    }
  }
}
