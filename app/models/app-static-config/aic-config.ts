export const aicConfig = {
  isAicEnabled: false,
  aicInfoPopUpMaxCount: 1,
  invitationLetterMessage:
    'You’ve been upgraded to the ALL-IN CLUB\n—a premium, invite-only experience.\n\nUnlock:\n ·  Enhanced gameplay\n ·  Exclusive perks\n ·  Premium benefits.\n\nDive right in, explore and make the most of your\nALL-IN CLUB privileges.\n\nLet the games begin!',
  buttonText: 'Update App',
  initialHeading: 'Congratulations',
  initialSubHeading: 'You\'ve been exclusively invited to the\n ALL-IN CLUB membership',
  logoInitialPart: 'ALL-IN',
  logoLaterPart: ' CLUB',
  logoSubHeader: 'EXCLUSIVE INVITATION',
  buttonTopText: 'Update your app to experience AIC',
  startShowRenewDays: 7,
  stopShowRenewDaysHome: 3,
  showAicWidgetValueHome: 10,
  withdrawSectionInfo: {
    showInfo: false,
    title: 'Avail FREE Withdrawals',
    subTitle: {
      lessThanMonthPackage: 'Tap info icon above to see the breakdown',
      available: 'Free withdrawals available for the month'
    }
  },
  aicSections: {
    discountedTickets: true,
    changeAppIcon: true,
    freeWithdrawal: true,
    inviteFriends: true
  },
  aicBannersConfig: {
    aicEmoji: {
      title: 'EXCLUSIVE EMOJIS',
      headerTitle: 'EMOJIS',
      headerSubTitle: 'EXCLUSIVE',
      show: true,
      imageStyle: { width: 140, height: 140 }
    },
    aicTheme: {
      title: 'EXCLUSIVE THROWABLES',
      headerTitle: 'THROWABLES',
      headerSubTitle: 'EXCLUSIVE',
      show: true,
      imageStyle: { width: 140, height: 140 }
    },
    aicAvatar: {
      title: 'EXCLUSIVE AVATARS',
      headerTitle: 'AVATARS',
      headerSubTitle: 'EXCLUSIVE',
      show: true,
      imageStyle: { width: 100, height: 100 }
    }
  },
  aicFaqs: [
    {
      id: 0,
      title: 'How do I join the ALL-IN CLUB and what’s the subscription fee?',
      content:
        'You can join the ALL-IN CLUB by subscribing to one of the available plans:\n ·  Monthly Plan (Introductory Offer): ₹1,999 (valid for 30 days)\n ·  Quarterly Plan: ₹4,999 (valid for 90 days)\nOnce your plan is nearing expiry or gets expired, you can renew by selecting a new plan. The renewed plan becomes active immediately after the current one expires.'
    },
    {
      id: 1,
      title: 'What are the benefits of joining the ALL-IN CLUB?',
      content:
        'The benefits of ALL-IN CLUB include:\n ·  Up to 10% rakeback on cash games (credited weekly)\n ·  3 Power-Ups per 30 days to boost cashback up to 2X for 12 hours\n ·  3 Free standard withdrawals per 30 days\n ·  Discounted tournament tickets\n ·  Exclusive avatars, emojis, throwables, and app icon'
    },
    {
      id: 2,
      title: 'How do Power-Ups work, and what happens after they expire?',
      content: 'Power-Ups double your cashback (up to 10%) for 12 hours. You get 3 Power-Ups every 30 days that can be activated anytime. Once activated, they cannot be paused or reused. After they expire, your cashback returns to the standard ALL-IN CLUB rate.'
    },
    {
      id: 3,
      title: 'Can I share my ALL-IN CLUB membership with friends?',
      content: 'No, the ALL-IN CLUB membership is non-transferable and meant for individual use only. Each player needs to subscribe separately to enjoy the exclusive benefits.'
    },
    {
      id: 4,
      title: 'What happens if I don’t use all my free withdrawals in a cycle?',
      content: 'Unused free withdrawals are not carried forward. Your quota resets at the start of your next membership cycle (every 30 days).'
    },
    {
      id: 5,
      title: 'What happens if I don’t use all my Power-Ups in a cycle?',
      content: 'Unused Power-Ups are not carried forward. Your quota of 3 Power-Ups resets every 30 days, regardless of whether you\'re on a monthly or quarterly plan.'
    }
  ],
  table: {
    enabled: false,
    powerUpHours: 12,
    infoModalMessages: {
      allInClub: {
        message1: 'Unlock a world of exclusive rewards and priority benefits with the ALL-IN CLUB membership.'
      },
      powerUp: {
        message1: 'Power-Ups is an exclusive ALL-IN CLUB feature that lets you enjoy a boosted Cashback.',
        message2: 'Activate Power-Up mode and boost your earned cashback.'
      }
    }
  },
  tourney: {
    enabled: false,
    discountChipAIC: 'ALL-IN CLUB',
    discountChipNonAIC: 'Get this at Special Price',
    aicJoinButtonText: 'Join Now',
    aicJoinViewMoreText: 'View More',
    aicBuyinModalHeading: 'Join the ALL-IN CLUB',
    aicBuyinModalSubHeading1: 'Discounted buy-ins for ALL-IN CLUB Members',
    aicBuyinModalSubHeading2: 'ALL-IN CLUB Privileges',
    aicBuyinModalFooterText: 'This is an invite only membership',
    discountExcludeMsg: 'Discounts Exclude Re-buys',
    discountAvailedMsg: 'You have already utilized your ALL-IN CLUB discount',
    discountAvailedJoinMsg: 'Join now at original price of',
    refundInfo: 'Refund will reflect registration discounts',
    aicBuyinBenefits: [
      {
        icon: 'image_rakeback_icon',
        text: 'Up to 10% cashback on all gameplay'
      },
      {
        icon: 'aic_gaming_experience_icon_white',
        text: 'Access exclusive emojis & throwables'
      },
      {
        icon: 'aic_power_up_icon',
        text: 'Enjoy 3 power-ups to boost cashback'
      }
    ]
  }
}
