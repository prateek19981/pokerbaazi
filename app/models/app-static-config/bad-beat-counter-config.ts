export const badBeatCounterConfig = {
  gameHandsForRunScore: 10,
  runMeterFilters: [
    {
      desc: '',
      key: '10-showdowns',
      selected: true,
      title: '10 Showdowns',
      value: 10
    },
    {
      desc: '',
      key: '25-showdowns',
      selected: false,
      title: '25 Showdowns',
      value: 25
    },
    {
      desc: '',
      key: '100-showdowns',
      selected: false,
      title: '100 Showdowns',
      value: 100
    }
  ],
  badBeatGuideModalMaxCount: 2,
  myBadBeatBackgroundVideoUri: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/bad-beat-bg-2.mp4',
  badBeatFiltersVideoUri: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/bad-beat-bg-1.mp4',
  badBeatGuide: {
    bbGivenDescription: 'Hands in which you WON despite being less than 20% favourite',
    bbReceivedDescription: 'Hands in which you LOST despite your opponent being less than 20% favourite',
    bbShowdownsDescription: 'Hands in which both you and your opponents went ALL-IN before the final (river) card',
    descriptions: [
      'A Bad beat happens when you are highly likely to win a hand but you end up losing.',
      'It\'s important to note that while you receive bad beats, you give some too!',
      'Checkout this one minute video to understand bad beats and how you can now track all your bad beats given and received.'
    ],
    thumbnail: 'image_bad_beat_video_thumbnail',
    title: 'Bad Beats - Demystified',
    videoUrl: 'https://web.pokerbaazicdn.com/app/bad-beat/bad-beat-english.mp4'
  },
  runMeterGuide: {
    thumbnail: 'image_run_meter_video_thumbnail',
    descriptions: [
      'Run Meter analyzes your hands allowing you to assess your performance in the hands you went all-in against other players in your last __HANDS_FOR_RUN_SCORE__ showdowns'
    ],
    runMeterSubtitle: 'Reflects your run in the last __HANDS_FOR_RUN_SCORE__ showdowns',
    videoUrl: 'https://web.pokerbaazicdn.com/app/bad-beat/bad-beat-run-meter.mp4'
  },
  badBeatCounterFaq: [
    {
      id: 0,
      title: 'What is a bad beat in poker?',
      content: 'A bad beat occurs when, in an intense hand with not more than two players going all-in before the river:\n\n \u25CF The hand doesn\'t tie, and the player with a 20% or lower winning probability ends up winning, OR \n\n \u25CF The hand ties, with one player having a 90% or higher probability of winning'
    },
    {
      id: 1,
      title: 'How often do I get bad beats in poker?',
      content: 'Some players experience a bad beat in their first five hands, while others may encounter it after playing a thousand hands. It\'s hard to predict when it will happen, but no one is immune to bad beats in poker.'
    },
    {
      id: 2,
      title: 'Are bad beats in online poker more compared to live games?',
      content: 'It might feel that you end up seeing more bad beats online but the reality is quite different!\n\n \u25CF As compared to live poker games, online games run 4-5 times faster \n\n \u25CF In live games, 15-20 hands get played per hour vs 80-100 hands per hour in online games on at least 2 tables. This number can go even higher considering multiple tables running simultaneously\n\nTherefore, you end up playing a lot more number of hands online and in doing so, you will naturally experience more volatility.'
    },
    {
      id: 3,
      title: 'What is Run Meter?',
      content: 'Run Meter measures your performance of winning, everytime you go all-in. It indicates, how far your actual winnings are when compared to your expected winnings.'
    },
    {
      id: 4,
      title: 'Is my Bad Beat Counter updated in real time?',
      content: 'Yes, your bad beat counter is updated in near real time after hand completion.'
    },
    {
      id: 5,
      title: 'For which game variant(s) is the bad beat counter live?',
      content: 'Currently, the bad beat counter is only available for Texas Hold\'em, PLO - 4,5,6 games - cash, tournaments, sit n go\'s, practice games, free rolls, switch and all-in or fold.'
    },
    {
      id: 6,
      title: 'How does showdown and bad beat counters accommodate RIT hands?',
      content: 'Run it twice (RIT) hands are considered as two separate hands in your showdown and bad beat counters.'
    },
    {
      id: 7,
      title: 'Since when have my Bad Beat Counter and Run Meter been updating?',
      content: 'Your Bad Beat Counter & Run Meter will show you stats of your showdown hands since 15 December\'23.'
    }
  ],
  defaultRunMeterState: {
    runMeterText: 'Your outcomes have been in line with your expectations. Keep going!',
    imageName: '1.049'
  },
  runMeterStates: {
    '0-0.5': {
      runMeterText: 'Things have gone south for you, but that\'s not because you were playing bad!'
    },
    '0.5-0.834': {
      runMeterText: 'You have experienced a rough patch. Don’t worry, persistence is the key!'
    },
    '0.834-1.166': {
      runMeterText: 'Your outcomes have been in line with your expectations. Keep going!'
    },
    '1.166-1.5': {
      runMeterText: 'Things have been working for you, but you don’t need to stop working hard!'
    },
    '1.5-100000': {
      runMeterText: 'Poker gods have been on your side. Keep going!'
    }
  }
}
