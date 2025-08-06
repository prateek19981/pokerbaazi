export const pslConfig = {
  isEnabled: false,
  isFloatingButtonEnabled: false,
  isRankUpdateModalActive: false,
  isPSLWorkAroundEnabled: false,
  showWidgetOnPSLHome: false,
  leaderBoardId: 0,
  cutOffRank: 40,
  ticketIssueDate: '2025-06-25',
  qualifierStartDateTime: '2025-06-25 20:00:00',
  qualifierEndDateTime: '2025-08-04 04:00:00',
  auctionStartDate: '2025-08-19 17:00:00',
  auctionStarTime: '2025-08-19 17:00:00',
  registrationStartTimeDiff: 3600,
  rankUpdateModalShowAfter: 86400000,
  pslHome: {
    timeLine: [
      {
        title: 'Claim PSL Tickets',
        maskedTitle: '',
        subtitle: 'Get 8 FREE tickets to online PSL qualifiers.',
        date: 'Starting Jun 11, 2025 ',
        image: 'psl_timeline_ticket',
        showCta: true,
        ctaText: 'Claim Now'
      },
      {
        title: 'Online Qualifiers',
        maskedTitle: '',
        subtitle: 'Play any 8 of the total 40 qualifiers to score points and make it to the teams.',
        date: 'Starting Jun 25 – Aug 3, 2025',
        image: 'psl_timeline_qualifier'
      },
      {
        title: 'Auction Ceremony',
        subtitle: 'Qualified players go through a bidding war LIVE on JioHotstar.',
        date: 'On Aug 19, 2025 ',
        image: 'psl_timeline_auction'
      },
      {
        title: 'Virtual Matches ',
        maskedTitle: '',
        subtitle: 'Play virtual matches for your Pro Team – catch every action LIVE on JioHotstar ',
        date: 'Starting Sep 11 – Sep 19, 2025',
        image: 'psl_virtual_matches'
      },
      {
        title: 'LIVE Matches in Goa',
        maskedTitle: '',
        subtitle: 'Experience the 5-day LIVE Gameplay and Finale in Goa – streaming LIVE on JioHotstar.',
        date: 'Starting Sep 24 – Sep 28, 2025',
        image: 'psl_timeline_trophy'
      }
    ],
    noRankFoooterHeading: 'Play qualifiers to get ranked!',
    noLBFooterHeading: 'Leaderboard coming soon!',
    rankBlockBadgeText: 'Qualifiers Completed',
    rankBlockTitlePositive: 'Congratulations! You Have Qualified For Auction',
    rankBlockLable1: 'Rank',
    rankBlockLable2: 'PSL Points',
    kycCtaText: 'Complete KYC',
    bannerHeading: 'PSL Timeline',
    qualifierInfoText:
      'Use your free tickets to play any 8 out of the 40 qualifiers. Rank in the Top 40 on the leaderboard to secure a spot in one of the PSL Teams.',
    auctionInfoText: 'Get featured on the big screen at the PSL Season 7 Auction, to be streamed LIVE on JioHotstar.',
    aboutPSL: {
      title: 'What is Poker Sports League?',
      description:
        'Poker Sports League (PSL) is India’s first and world’s largest free-entry poker league. It sportifies the game of poker through a unique team-based format, where each team comprises professional and amateur players.',
      tiles: [

        {
          title: 'Team Based Format',
          description: 'A unique team-based poker league with a mix of recreational and professional poker players',
          image: 'psl_teams'
        },
        {
          title: 'Biggest Poker League',
          description: 'Participate in the world’s biggest poker league for FREE with a PrizePool of 2.5 CR',
          image: 'psl_league'
        },
        {
          title: 'Free to Play',
          description: 'Play for free and qualify into a team',
          image: 'psl_free_pass'
        },
        {
          title: 'Learn and compete',
          description: 'Play alongside and against the top poker pros of india in a team format & take your game to the next level',
          image: 'psl_learn'
        },
        {
          title: 'Live experience',
          description: 'Fly down to Goa for an all-expenses paid experience to compete in the grand finale',
          image: 'psl_flight'
        },
        {
          title: 'Streamed Live',
          description: 'Live broadcast of gameplay on JioHotstar',
          image: 'psl_about_auction'
        }
      ],
      secondaryTitle: 'Top 40* Players win',
      secondaryTiles: [
        {
          title: 'Entry into a team',
          description: '8 teams will bid to draft the qualifiers',
          image: 'psl_team_entry'
        },
        {
          title: 'Assured Rewards',
          description: 'Bidding for qualifying players start at INR 50,000 in the auction.',
          image: 'psl_assured_reward'
        },
        {
          title: 'Finale in Goa',
          description: 'Experience LIVE gameplay during the Grand Finale in Goa.',
          image: 'psl_location'
        }
      ],
      whyPSLTitle: 'Why Participate?',
      whyPSLDesc: '',
      whyPSLRemarks: [
        'FREE for All: Secure your spot in PokerBaazi Poker Sports League by playing the FREE qualifiers',
        'Assured Rewards: Bidding for qualifying players start at INR 50,000 in the auction',
        'Learn from the SHARKS: Train and play with the top Poker players of India in one of the Pro Teams & take your game to the next level',
        'JioHotstar: Get featured on JioHotstar & showcase your poker skills across the nation',
        'The Live Experience: Enjoy an all-expenses-paid trip to Goa for the final 5 days with the Pro Teams'
      ]
    },
    qualifierInfoHeading: 'From Jun 25 to Aug 3, 2025',
    qualifierListEmptyHeading: 'Registration for qualifiers will begin soon.',
    qualifierListEmptyDescription: 'Come back later for more details!',
    pslDisclaimer: 'Subject to retained players from the previous season',
    auctionInfoTitle: 'On Aug 19',
    hiddenTabs: ['']
  },
  claimSheet: {
    title: 'Join the PSL Season 7 for FREE',
    description: 'Secure your spot by playing any 8 out of 40 online qualifiers for FREE.',
    buttonText: 'Claim Now',
    disclaimer: 'Note: Registrations open 1 hour prior to each qualifier.'
  },
  widgets: {
    kyc: {
      title: 'Get Verified',
      description: 'Complete your KYC to claim Free PSL Pass',
      buttonText: 'Complete KYC',
      secondaryButtonText: 'PSL Home'
    },
    eligibility: {
      tournament: {
        title: 'Not Eligible for PSL yet',
        description: 'Play atleast {totalSteps} to unlock access',
        buttonText: 'Play',
        hint: 'You have played {currentStep}.'
      }
    },
    preQualifier: {
      title: 'PSL Golden Tickets',
      description: 'One ticket. Unlimited action. Your PSL journey starts',
      datePrefix: 'Starting from',
      countDownTitle: 'Opens In'
    },
    claimTicketCarousal: {
      ctaText: 'Claim Ticket',
      secondaryCtaText: 'PSL Home',
      items: [
        {
          title: 'Poker Sports League is back',
          description: 'Welcome to India’s first and world’s largest free-entry poker league.',
          image: 'psl_logo'
        },
        {
          title: 'Claim your tickets for FREE',
          description: 'Claim your PSL tickets to play any 8 out of 40 online qualifiers.',
          image: 'psl_ticket'
        },
        {
          title: 'Play with India’s top PROs',
          description: 'Play with Pro Teams. All matches will be streamed LIVE on JioHotstar.',
          image: 'psl_trophy'
        }
      ]
    },
    auctionRank: {
      qualifiedTitle: 'You Made It!',
      qualifiedDescription: 'Get ready for the auction in Goa - streamed LIVE on JioHotstar.',
      notQualifiedTitle: 'Nice Try!',
      notQualifiedDescription: 'You didn’t qualify, but your game was on point.',
      finalRankHeading: 'Final Leaderboard Rank ',
      rankHeading: 'Leaderboard Rank',
      disclaimer: '*Subject to retained players from the previous season',
      probableQualifyTitle: 'Free tickets exhausted',
      probableQualifyDescription: 'Your final rank will be revealed after all qualifiers are over. ',
      notParticipatedTitle: 'Qualifiers Closed!',
      notParticipatedDescription: 'You missed all the qualifiers this time. Catch the action next season!'
    },
    auctionLive: {
      title: 'Auction Is LIVE!',
      description: 'Don’t miss a moment—Stream LIVE on PokerBaazi .',
      date: 'On Aug 19, 2025',
      buttonText: 'Stream Now',
      badgeText: 'Live',
      auctionLink: ''
    }
  },
  widgetButtonConfig: {
    checkLeaderboard: {
      text: 'Check Leaderboard',
      isPrimary: true,
      action: 'leaderboard'
    },
    leaderboard: {
      text: 'Leaderboard',
      isPrimary: false,
      action: 'leaderboard'
    },
    viewQualifier: {
      text: 'View Qualifiers',
      isPrimary: true,
      action: 'qualifier'
    },
    pslHome: {
      text: 'PSL Home',
      isPrimary: true,
      action: 'pslHome'
    },
    pslHomeSecondary: {
      text: 'PSL Home',
      isPrimary: false,
      action: 'pslHome'
    }
  },
  qualifierRegStartDateTime: '2025-06-25 19:00:00',
  auctionEndDateTime: '2025-08-19 20:00:00',
  pslLeaderboardUpdateModalConfig: {
    title: 'My PSL Leaderboard ',
    topBgImage: 'psl_qualifier_bg',
    rankItemGrid: [
      {
        title: 'PSL Points',
        image: 'image_points',
        key: 'secondary',
        value: 0,
        jumpValue: 0
      },
      {
        title: 'Rank',
        image: 'image_rank',
        key: 'primary',
        value: 0,
        jumpValue: 0
      }
    ],
    rankChangeConfig: {
      rankUpImage: 'image_rank_up',
      rankUpBgImage: 'image_rank_green_bg',
      rankDownImage: 'image_rank_down',
      rankDownBgImage: 'image_rank_red_bg',
      rankSameImage: 'image_rank_no_change',
      rankSameBgImage: 'image_rank_orange_bg',
      rankUpText: 'Rank Up',
      rankDownText: 'Rank Down',
      rankSameText: 'Update'
    },
    messageItem: {
      image: 'image_hint',
      title: '',
      description: '',
      noUpdateDesc: 'Your rank is unchanged. Play and win more tournaments to boost your rank',
      rankUp: {
        topTitle: 'Great job! You are swiftly moving up the PSL Leaderboard!',
        topDesc: 'You\'re in the Top 40! Maintain your rank to secure your spot in a PSL Pro Team.',
        title: 'Great job! You are swiftly moving up the PSL Leaderboard!',
        desc: 'Rank in the Top 40 on the leaderboard to secure your spot in a PSL Pro Team.'
      },
      rankDown: {
        topTitle: 'Don\'t Worry! You are in the top 40 on the PSL Leaderboard!',
        topDesc: 'Play more qualifiers to maintain your rank and secure your spot in a PSL Pro Team.',
        title: 'Don\'t Worry! You can still climb the PSL Leaderboard!',
        desc: 'Play more qualifiers to increase your chances of moving into the top 40 ranks.'
      },
      rankSame: {
        topTitle: 'Grind More! Your leaderboard rank remains unchanged.',
        topDesc: 'You\'re in the Top 40! Maintain your rank to secure your spot in a PSL Pro Team.',
        title: 'Grind More! Your leaderboard rank remains unchanged.',
        desc: 'Rank in the Top 40 on the leaderboard to secure your spot in a PSL Pro Team.'
      },
      ticketExhausted: {
        topTitle: 'Well played! You\'ve used all your free tickets.',
        topDesc: 'Your final rank will be revealed after all qualifiers are over.',
        title: 'Well played! You\'ve used all your free tickets.',
        desc: 'You couldn\'t be part of a PSL Pro Team this time, but you fought hard!'
      }
    },
    buttonText: 'PSL Leaderboard'
  },
  pslFaqs: [
    {
      id: 1,
      title: 'When is PokerBaazi PSL Season 7 happening? ',
      content:
        'PokerBaazi PSL Season 7 will take place in three phases. Phase 1 features the online qualifiers, running from June 25th to August 3rd, 2025. Top 40 players on the leaderboard (subject to retained players from previous season) will qualify for the auction to be held in Goa on August 19th, 2025. This is followed by Phase 2—the virtual league matches, which will be held from September 11th to September 19th, 2025. The season will conclude with Phase 3, with five days of live matches in Goa, scheduled from September 24th to 28th, 2025.'
    },
    {
      id: 2,
      title: 'How can we participate in PokerBaazi PSL Season 7?',
      content: 'You can be a part of one of the teams by playing a series of FREE to play online PSL qualifiers on the PokerBaazi app.'
    },
    {
      id: 3,
      title: 'Is there a registration fee?',
      content: 'No, PokerBaazi PSL is FREE to register.'
    },
    {
      id: 4,
      title: 'What are the perks of being part of the Pro teams?',
      content:
        'Once a player qualifies for the auction, they are guaranteed a base price of INR 50,000 during the auction ceremony. They will also receive an all-expenses-paid trip to Goa to compete in Phase 3 of the PSL and be featured on JioHotstar.'
    },
    {
      id: 5,
      title: 'How many total qualifiers are there, and how many can a player participate in?',
      content:
        'There will be a total of 40 qualifiers. Each player can participate in up to 8 qualifiers at their convenience. One qualifier will be held daily at 8 PM, from June 25th to August 3rd.'
    },
    {
      id: 6,
      title: 'How many players can qualify through the online PSL qualifiers?',
      content:
        'Play any 8 of the total 40 qualifiers to score points. The top 40* players on the leaderboard are guaranteed a spot in one of the PokerBaazi PSL teams. (*Subject to retained players from the previous season)'
    },
    {
      id: 7,
      title: 'Do I need KYC verification to play PokerBaazi PSL qualifiers?',
      content:
        'Yes, KYC verification is mandatory to play online PSL qualifiers. In case there are any irregularities found in your KYC, the management has the right to reject and disqualify you from participating in PSL.'
    },
    {
      id: 8,
      title: 'Can I play PokerBaazi PSL qualifiers if I am residing in a state where poker is banned?',
      content: 'No, unfortunately if you belong to a state where online poker is banned then you would be restricted from playing PSL.'
    },
    {
      id: 9,
      title: 'Can international players play in the PokerBaazi PSL qualifiers?',
      content:
        'A player needs to be of Indian origin and should have an Aadhar card. For the live finale the player must be physically present in India.'
    },
    {
      id: 10,
      title: 'How many teams are there in PSL S7? ',
      content: 'There are 8 teams in PSL S7.'
    },
    {
      id: 11,
      title: 'What is the team composition for PokerBaazi PSL S7?',
      content: 'Each team comprises 11 players: 1 Captain, 4 Pros (3 Male & 1 Female), 5 Qualifiers, and 1 Wildcard.'
    },
    {
      id: 12,
      title: 'What is the schedule for PokerBaazi PSL S7?',
      content:
        'Qualifier on PokerBaazi: Jun 25 - Aug 3, Auction on JioHotstar: Aug 19th, Virtual Matches on JioHotstar: Sep 11 - Sep 19, Live Matches in Goa: Sep 24 - Sep28'
    },
    {
      id: 13,
      title: 'How does the auction work?',
      content:
        'Once you make it into the top 40* on the PSL leaderboard, you will enter a bidding process during the Auction Ceremony, scheduled for August 19th, 2025, where teams will bid for players. (*Subject to retained players from the previous season)'
    },
    {
      id: 14,
      title: 'What fee do I receive as a player who qualifies for the auction?',
      content:
        'A player who qualifies for the auction receives a base fee of INR 50,000, which serves as the starting bid amount during the auction ceremony.'
    },
    {
      id: 15,
      title: 'What action will be taken if a technical error occurs?',
      content:
        'If you\'re unable to play due to slow internet connections, faulty hardware, internet connection failure, low computer configuration, or any other reason not attributable to us, we are not responsible for the issue.'
    },
    {
      id: 16,
      title: 'Can I choose the team of my choice?',
      content:
        'No, in PSL, players cannot choose their own teams. Only the team owners and captains can select players from the draft. Once selected, you must play for the team you are selected for.'
    },
    {
      id: 17,
      title: 'How are leaderboard points calculated for the Online qualifiers?',
      content:
        'The prize pool will be dynamically calculated based on the total number of entries, with each valid entry adding 20 points to the prize pool.{newLine}For Example:{newLine}If there are 1,000 entries, the prize pool will be (1000 X 20) = 20,000 points.{newLine}Leaderboard points are the sum of points scored in the qualifiers played.'
    },
    {
      id: 18,
      title: 'What is the criteria to become a captain of a team? ',
      content: 'Captains are directly drafted by the team owners.'
    },
    {
      id: 19,
      title: 'What is the criteria to become a wildcard of a team?',
      content: 'Wildcards are directly drafted by the team owners and the captains.'
    },
    {
      id: 20,
      title: 'What is the selection criteria for the Pro draft?',
      content:
        'Male:{newLine} - Pokerguru ranking (Cashes) from Oct 1st 2024 - Jun 30th 2025{newLine} - Global Poker Index POY 2025 (India){newLine}Female:{newLine} - Pokerguru ranking (Cashes) from Oct 1st 2024 - Jun 30th 2025{newLine} - Global Poker Index POY 2025 (India) + Hendon mob all time cashes '
    },
    {
      id: 21,
      title: 'What is the base bidding price for the Pro category player?',
      content: 'The base bidding price for each Pro is ₹2,00,000'
    },
    {
      id: 22,
      title: 'What happens if two or more players have equal points on the leaderboard?',
      content: 'In case two (or more) players have equal points, we will resort to the following tie breakers -{newLine} 1. The points displayed on the leaderboard are rounded off to the nearest whole number, but for a tie breaker, we will refer to the decimal values for both players. The player with the higher value will be allotted the better rank.{newLine} 2. In case the players have the same decimal value, then we will consider the number of qualifiers played by the players in question. The player with lesser qualifiers played will be allotted a better rank.{newLine} 3. In case there is still a tie, then we will resort to calculating the total entries in each qualifier played by the players in question. The player with the greater number of entries will be allotted the higher rank. '
    },
    {
      id: 23,
      title: 'Have any other questions?',
      content:
        'Please write to us at info@pokersportsleague.com or contact us at +91 7972845658 and we will get back to you at the earliest.'
    }
  ],
  pslTitle: 'Poker Sports League',
  pslTnC: [
    {
      title: 'If you belong to a state where online poker is banned, then you will be restricted from playing PSL.'
    },
    {
      title:
        'A player needs to be of Indian origin and should have an Aadhar card. For the live finale the player must be physically present in India.',
      highlights: [
        {
          term: 'A player needs to be of Indian origin and should have an Aadhar card.',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title:
        'If you\'re unable to play due to slow internet connections, faulty hardware, internet connection failure, low computer configuration, or any other reason not attributable to us, we are not responsible for the issue.'
    },
    {
      title:
        'KYC verification is mandatory to play in the online qualifiers.  In case there are any irregularities found in a player’s KYC, the management shall have the final say and hold the right to disqualify or restrict any player from participating in PSL.',
      highlights: [
        {
          term: 'KYC verification is mandatory to play in the online qualifiers.',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title:
        'In PSL, our structure is one where the Team owner and the captain select the players from the draft. Once selected, you have to play for the team you are selected for.',
      highlights: [
        {
          term: 'Once selected, you have to play for the team you are selected for.',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title: 'The total number of entries in each qualifier is restricted to 2500.',
      highlights: [
        {
          term: 'The total number of entries in each qualifier is restricted to 2500.',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title: 'Prize Pool Formula',
      data: [
        'The prize pool will be dynamically calculated based on the number of total entries.',
        'Each valid entry adds 20 points to the prize pool.',
        'Example: If there are 1,000 entries, the prize pool will be 20,000 points. '
      ],
      highlights: [
        {
          term: 'Prize Pool Formula',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title: 'Payout Structure',
      data: [
        'Approximately 33% of the field will be paid.',
        'This payout percentage will be visible in the tournament lobby in real time.'
      ],
      highlights: [
        {
          term: 'Payout Structure',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title: 'Final Prize Distribution',
      data: ['The final prize list will be locked and visible once late registration ends.'],
      highlights: [
        {
          term: 'Final Prize Distribution',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title:
        'In the event of a technical issue during a qualifier tournament, the following Standard Operating Procedures (SOPs) will be followed:',
      data: [
        'If the tournament is cancelled within the first one hour of gameplay, all participating users will be refunded their entry ticket.',
        'If the tournament is cancelled after one hour, players will be notified via email, and the prize pool (i.e., Circuit Points or equivalent) will be distributed using the ICM (Independent Chip Model) based on remaining chip stacks at the time of cancellation.'
      ],
      highlights: [
        {
          term: 'Standard Operating Procedures (SOPs) will be followed:',
          color: '#7C7C7C'
        }
      ]
    },
    {
      title:
        'PokerBaazi and the Poker Sports League (PSL) reserve the right to modify, amend, or withdraw any of the above terms at their sole discretion and at any time.'
    },
    {
      title: 'The decision of PokerBaazi and PSL in all matters related to tournament operations shall be final and binding.'
    }
  ],
  pslLeaderboardInfoSheet: {
    heading: 'Point structure and calculation',
    data: [
      {
        title: 'Prize Pool Formula',
        items: [
          'The prize pool will be dynamically calculated based on the number of total entries.',
          'Each valid entry adds 20 points to the prize pool. Example: If there are 1,000 entries, the prize pool will be 20,000 points.'
        ]
      },
      {
        title: 'Payout Structure',
        items: [
          'Approximately 33% of the field will be paid.',
          'This payout percentage will be visible in the tournament lobby in real time'
        ]
      },
      {
        title: 'Final Prize Distribution',
        description: 'The final prize list will be locked and visible once late registration ends.'
      },
      {
        title: 'How Are Leaderboard Points Calculated',
        description:
          'The prize pool will be dynamically calculated based on the total number of entries, with each valid entry adding 20 points to the prize pool.{newLine}For Example:{newLine}If there are 1,000 entries, the prize pool will be (1000 X 20) = 20,000 points.{newLine}Leaderboard points are the sum of points scored in the qualifiers played. '
      }
    ]
  }
}
