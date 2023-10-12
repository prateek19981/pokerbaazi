export const badBeatCounterConfig = {
  minimumNumOfShowdown: 10,
  badBeatGuideModalMaxCount: 2,
  myBadBeatBackgroundVideoUri: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/bad-beat-bg-2.mp4',
  badBeatFiltersVideoUri: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/bad-beat-bg-1.mp4',
  badBeatGuide: {
    thumbnail: 'image_bad_beat_video_thumbnail',
    title: 'Bad Beats - Demystified',
    descriptions: [
      'A Bad Beat happens when you are an overwhelming favourite to win but you end up losing.',
      "It's important to note that while you receive bad beats, you give some too!",
      'Check out a small explainer as to how you can track the bad beats given & taken in the video above!'
    ],
    videoUrl: 'https://web.pokerbaazicdn.com/app/bad-beat/bad-beat-english.mp4',
  },
  runMeterGuide: {
    thumbnail: 'image_run_meter_video_thumbnail',
    descriptions: [
      "Run Meter analyzes your hands allowing you to assess your performance in the hands you went all-in against other players in your last 100 showdowns"
    ],
    videoUrl: 'https://web.pokerbaazicdn.com/app/bad-beat/bad-beat-run-meter.mp4',
  },
  badBeatCounterFaq: [{
    id: 0,
    title: 'What is a bad beat in poker?',
    content: "A bad beat in poker happens when you lose an intense poker hand. For a bad beat to happen, the following conditions must be met:\n\n \u25CF Both you and your opponent should be all-in before the final card is revealed, AND \n\n \u25CF You should be atleast 80% favourite to win the hand"
  },
  {
    id: 1,
    title: 'How often do I get bad beats in poker?',
    content: "Some players experience a bad beat in their first five hands, while others may encounter it after playing a thousand hands. It's hard to predict when it will happen, but no one is immune to bad beats in poker."
  },
  {
    id: 2,
    title: 'Are bad beats in online poker more compared to live games?',
    content: "It might feel that you end up seeing more bad beats online but the reality is quite different!\n\n \u25CF As compared to live poker games, online games run 4-5 times faster \n\n \u25CF In live games, 15-20 hands get played per hour vs 80-100 hands per hour in online games on at least 2 tables. This number can go even higher considering multiple tables running simultaneously\n\nTherefore, you end up playing a lot more number of hands online and in doing so, you will naturally experience more volatility."
  },
  {
    id: 3,
    title: 'What is Run Meter?',
    content: "Run Meter measures your performance of winning, everytime you go all-in. It indicates, how far your actual winnings are when compared to your expected winnings."
  },
  {
    id: 4,
    title: 'Is my Bad Beat Counter updated in real time?',
    content: "Yes, your bad beat counter is updated in near real time after hand completion."
  },
  {
    id: 5,
    title: 'For which game variant(s) is the bad beat counter live?',
    content: "Currently, the bad beat counter is only available for Texas Hold'em, PLO - 4,5,6 games - cash, tournaments, sit n go's, practice games, free rolls, fast and all-in or fold."
  },
  {
    id: 6,
    title: 'How does showdown and bad beat counters accommodate RIT hands?',
    content: "Run it twice (RIT) hands are considered as two separate hands in your showdown and bad beat counters."
  },
  {
    id: 7,
    title: 'Since when have my Bad Beat Counter and Run Meter been updating?',
    content: "Your Bad Beat Counter & Run Meter will show you stats of your showdown hands since 15 December'23."
  }],
  defaultRunMeterState: {
    runMeterText: 'Reality and expectations have been fairly close for you!',
    imageName: '1.049'
  },
  runMeterStates: {
    '0-0.3624': {
      runMeterText: 'Things have gone south for you, but that\'s not because you were playing bad!',
      imageName: '0.424'
    },
    '0.3625-0.4474': {
      runMeterText: 'Things have gone south for you, but that\'s not because you were playing bad!',
      imageName: '0.474',
    },
    '0.4475-0.5324': {
      runMeterText: 'Things have gone south for you, but that\'s not because you were playing bad!',
      imageName: '0.524',
    },
    '0.5325-0.6174': {
      runMeterText: 'You have experienced a rough patch. Don\'t worry, persistence is the key!',
      imageName: '0.574',
    },
    '0.6175-0.7024': {
      runMeterText: 'You have experienced a rough patch. Don\'t worry, persistence is the key!',
      imageName: '0.649',
    },
    '0.7025-0.7874': {
      runMeterText: 'You have experienced a rough patch. Don\'t worry, persistence is the key!',
      imageName: '0.749',
    },
    '0.7875-0.8724': {
      runMeterText: 'You have experienced a rough patch. Don\'t worry, persistence is the key!',
      imageName: '0.849',
    },
    '0.8725-0.9574': {
      runMeterText: 'Reality and expectations have been fairly close for you!',
      imageName: '0.949',
    },
    '0.9575-1.0424': {
      runMeterText: 'Reality and expectations have been fairly close for you!',
      imageName: '1.049',
    },
    '1.0425-1.1274': {
      runMeterText: 'Reality and expectations have been fairly close for you!',
      imageName: '1.149',
    },
    '1.1275-1.2124': {
      runMeterText: 'Things have been working for you, but you don’t need to stop working hard!',
      imageName: '1.249',
    },
    '1.2125-1.2974': {
      runMeterText: 'Things have been working for you, but you don’t need to stop working hard!',
      imageName: '1.349',
    },
    '1.2975-1.3824': {
      runMeterText: 'Things have been working for you, but you don’t need to stop working hard!',
      imageName: '1.424',
    },
    '1.3825-1.4674': {
      runMeterText: 'Things have been working for you, but you don’t need to stop working hard!',
      imageName: '1.474',
    },
    '1.4675-1.5524': {
      runMeterText: 'Poker gods have been on your side. Keep going!',
      imageName: '1.524',
    },
    '1.5525-1.6374': {
      runMeterText: 'Poker gods have been on your side. Keep going!',
      imageName: '1.554',
    },
    '1.6375-100000': {
      runMeterText: 'Poker gods have been on your side. Keep going!',
      imageName: '1.555',
    },
  },
}
