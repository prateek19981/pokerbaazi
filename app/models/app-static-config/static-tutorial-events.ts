export const tutorialUsersData = {
  userName: {
    currentUser: 'You',
    firstUser: 'Nikita',
    secondUser: 'Arjun',
    thirdUser: 'Rahul',
    fourthUser: 'Ankita',
  }
}

const holeCardsEventHand1 = { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }] }, delay: { english: 0, hindi: 0 } }
const holeCardsEventHand2 = { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }] }, delay: { english: 0, hindi: 0 } }

export const tutorialConfig = {
  userSeats: [
    {
      seatId: 0,
      userId: 10552,
      avatarId: 101,
      username: tutorialUsersData.userName.currentUser,
      stake: 200,
      level: '',
      device: '',
      location: '',
      state: 'none',
      cards: [],
    },
  ],
  roomProperties: {
    ante: 0,
    configId: 1,
    gameId: 1,
    isRit: false,
    extraTime: 30,
    bigBlind: 10,
    smallBlind: 5,
    numberOfSeats: 5,
    isExtraTimeEnabled: true,
    miniGameTypeId: 1,
    gameType: 'Tutorial',
    maxSize: 5,
    isAnonymous: false,
    isStraddle: false,
    antiBankingTime: 0,
    additionalExtraTime: 10,
    additionalExtraTimeLevelInterval: 10,
    disconnectTime: 30,
    isAllInIfChipsDecimal: true,
    isDepositBalanceAllowed: true,
    isPrivateTable: false,
    isPromoBalanceAllowed: true,
    isWaitlist: false,
    isWinBalanceAllowed: true,
    maxBuyIn: 1000,
    minBuyIn: 200,
    handId: Date.now()
  },
  events: [
    { cmd: 'game.show_message', params: { text: { english: "You will be automatically seated at the <color><yellow>bottom of the table<color>. You have <icon>chip-icon<icon> 200 chips to play.", hindi: "आप अपने आप ही Table पर <color><yellow>नीचे की ओर<color> बैठे होंगे। आपके पास खेलने के लिए <icon>chip-icon<icon> 200 चिप्स हैं।" }, sound: { english: 'h1d1_en', hindi: 'h1d1_hi' } }, delay: { english: 500, hindi: 500 }, screenNo: 1, disablePrevious: true },
    { cmd: 'game.wait', params: {}, delay: { english: 5500, hindi: 5500 }, journeyStarted: 'introduction' },
    { cmd: 'game.show_hand_strength_meter', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_your_seat_image', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.show_your_seat_image', params: { show: false }, delay: { english: 600, hindi: 600 } },
    { cmd: 'game.show_message', params: { text: { english: "Poker is a card game that is usually played between <color><yellow>2 to 6 players.<color> Today, we are playing  with <color><yellow>4 opponents.<color>", hindi: "आमतौर पर, खेल <color><yellow>2<color> और <color><yellow>6 खिलाड़ियों<color> के बीच खेला जाता है। आज हम <color><yellow>4<color> खिलाड़ियों के साथ खेल रहे हैं।" }, sound: { english: 'h1d2_en', hindi: 'h1d2_hi' } }, delay: { english: 2000, hindi: 2000 }, screenNo: 2 },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 101, username: tutorialUsersData.userName.currentUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 102, username: tutorialUsersData.userName.firstUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 103, username: tutorialUsersData.userName.secondUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 3, userId: 10556, avatarId: 104, username: tutorialUsersData.userName.thirdUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [] }, { seatId: 5, userId: 10557, avatarId: 105, username: tutorialUsersData.userName.fourthUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [] }], }, delay: { english: 0, hindi: 0 }, hideOnReset: true },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 4000, hindi: 4000 }, },
    { cmd: 'game.game_start', params: { "dealerSeatId": 3, "smallBlindSeatId": 4, "bigBlindSeatId": 5, "straddleSeatId": -1 }, delay: { english: 500, hindi: 500 } },

    { cmd: 'game.wait', params: {}, delay: { english: 3500, hindi: 500 }, },
    { cmd: 'game.chating', params: { "userName": tutorialUsersData.userName.fourthUser, "message": "Bro! New to game, dont worry, its super fun", "chatBubble": true, "avatarNumber": 105, "replyToMessageType": null, "replyToUsername": null, "replyToMessage": null, "voiceMessage": null, "voiceDuration": 0 }, delay: { english: 2000, hindi: 2000 }, },
    { cmd: 'game.throw_object', params: { "objectId": "103", "toSeatId": 0, "fromSeatId": 4, "message": "Success." }, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.show_message', params: { text: { english: 'The game is played <color><yellow>clockwise<color>. <color><yellow>2 cards<color> are dealt to each player from the <color><yellow>Dealer<color> position marked as <icon>dealer-icon<icon>, which they can only see.', hindi: "खेल घड़ी की दिशा में <color><yellow>(Clockwise)<color> खेला जाता है। हर एक खिलाड़ी को <icon>dealer-icon<icon><color><yellow>(Dealer)<color> से शुरू कर के <color><yellow>2 (Cards)<color> बांटे जाते हैं। जो केवल उन्हें ही दिखाई देंगे।" }, sound: { english: 'h1d3_en', hindi: 'h1d3_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 3 },
    { cmd: 'game.wait', params: {}, delay: { english: 10, hindi: 10 }, },
    { cmd: 'game.show_arrows', params: { }, delay: { english: 3000, hindi: 3000 } },
    { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "HEARTS", "value": "EIGHT" }] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_table_dealer_button_border', params: { opacity: 1 }, delay: { english: 1500, hindi: 1500 }, },
    { cmd: 'game.show_table_dealer_button_border_animation', params: { opacity: 1 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_dealer_animation', params: { }, delay: { english: 500, hindi: 500 } },

    { cmd: 'game.wait', params: {}, delay: { english: 4000, hindi: 4000 }, },
    { cmd: 'game.hide_arrows', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_table_dealer_button_border', params: { opacity: 0 }, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>5 more cards<color> are revealed during the course of the game that are <color><yellow>common<color> to all players.", hindi: 'खेल के दौरान 5 और cards सामने आते हैं। जो हर players के लिए <color><yellow>common<color> होते है।' }, sound: { english: 'h1d4_en', hindi: 'h1d4_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 4 },
    { cmd: 'game.table_show_card_preview', params: { play: false }, delay: { english: 5000, hindi: 3000 } },
    { cmd: 'game.reset_deal_cards', params: { }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.table_show_card_preview', params: { play: true }, delay: { english: 1000, hindi: 2000 } },
    { cmd: 'game.show_message', params: { text: { english: "The objective of the game is to make the best<color><yellow> 5 card combination<color> to <color><yellow>win the hand<color> (round).", hindi: 'खेल का उद्देश्य Best <color><yellow>5-cards<color> का <color><yellow>Combination<color> बनाना होता है।' }, sound: { english: 'h1d5_en', hindi: 'h1d5_hi' } }, delay: { english: 6000, hindi: 5000 }, screenNo: 5 },
    { cmd: 'game.table_hide_card_preview', params: { }, delay: { english: 0, hindi: 0 } },

    // TODO: add user action
    { cmd: 'game.show_message', params: { text: { english: "Click here to learn about <color><yellow>hand rankings<color>.", hindi: '<color><yellow>हैंड रैंकिंग<color> चार्ट देखने के लिए यहाँ क्लिक कीजिए।' }, sound: { english: 'h1d6_en', hindi: 'h1d6_hi' } }, delay: { english: 500, hindi: 500 }, screenNo: 6, journeyStarted: 'preview' },
    { cmd: 'game.table_toggle_hand_strength_meter', params: { hideModal: true }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.table_show_hand_pointer', params: { key: 'handStrength' }, delay: { english: 0, hindi: 0 }, userAction: 'handStrength', skipPrevious: true },
    { cmd: 'game.show_table_show_hand_ranking_arrow', params: { show: true }, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.wait', params: {}, delay: { english: 1500, hindi: 1500 }, },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "The hand ranking chart shows the strength of the <color><yellow>best 5 card combinations<color> from bottom to top.", hindi: 'हैंड रैंकिंग चार्ट आपको बढ़ते हुए क्रम में बेस्ट <color><yellow>5 cards ka combination<color> दिखाता हैं।' }, sound: { english: 'h1d7_en', hindi: 'h1d7_hi' } }, delay: { english: 6800, hindi: 4800 }, screenNo: 7 },
    { cmd: 'game.table_toggle_hand_strength_meter', params: { hideModal: true }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.show_message', params: { text: { english: "During <color><yellow>gameplay<color>, you can always access this <color><yellow>hand ranking chart<color> from here.", hindi: 'खेल के दौरान, आप कभी भी <color><yellow>हैंड रैंकिंग चार्ट<color> को यहाँ से खोल कर देख सकते है।' }, sound: { english: 'h1d8_en', hindi: 'h1d8_hi' } }, delay: { english: 3000, hindi: 3000 }, screenNo: 8, journeyStarted: 'hand_ranking' },
    { cmd: 'game.table_show_sound_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_toggle_hand_strength_meter', params: { hideModal: true }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_strength_meter_overlay', params: { show: true }, delay: { english: 2500, hindi: 2500 }, },
    { cmd: 'game.table_show_hand_strength_meter_overlay', params: { show: false }, delay: { english: 100, hindi: 100 }, },
    { cmd: 'game.table_toggle_hand_strength_meter', params: { hideModal: true }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_sound_button', params: { show: true }, delay: { english: 200, hindi: 200 } },

    { cmd: 'game.show_message', params: { text: { english: "Now, let’s play our<color><yellow> first <color>hand.", hindi: "चलिए अपना पहला <color><yellow>'हैंड'<color> खेलते हैं" }, sound: { english: 'h1d9_en', hindi: 'h1d9_hi' } }, delay: { english: 1800, hindi: 1800 }, screenNo: 9 },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.show_message', params: { text: { english: "The two players sitting to the left of the <color><yellow>'Dealer'<color> are <color><yellow>Small Blind (SB)<color> and <color><yellow>Big Blind (BB)<color>, which are Rahul and Ankita, who put <color><yellow>compulsory<color> bets at the start of every hand.", hindi: "<color><yellow>डीलर (D)<color> से बाईं ओर बैठ दो खिलाड़ी <color><yellow>'Small Blind<color>(राहुल) और <color><yellow>Big Blind<color>(अंकिता) हैं जिनका प्रत्येक 'हैंड' की शुरुआत में 'बेट' (Bet) लगाना आवश्यक होता है।" }, sound: { english: 'h1d10_en', hindi: 'h1d10_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 10 },
    { cmd: 'game.wait', params: {}, delay: { english: 2000, hindi: 2000 }, },
    { cmd: 'game.show_arrows', params: { arrowNum: 'One' }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "SB", "userChips": 195.00, "betAmout": 5.00, "previousBetAmount": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_player_badge_animation', params: { seatId: 3, status: 'sb' }, delay: { english: 500, hindi: 500 }, },
    holeCardsEventHand1,
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, "previousPotAmount": 0, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.player_info', params: { "playerCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "betPerRound": 0, "userBestHand": null, "extraHandTime": 11 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_arrows', params: { arrowNum: 'Two' }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "BB", "userChips": 190.00, "betAmout": 10.00, "previousBetAmount": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "None", "isPlaying": true, numOfChips: 2 }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.table_show_player_badge_animation', params: { seatId: 4, status: 'bb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, "previousPotAmount": 5, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.wait', params: {}, delay: { english: 6500, hindi: 3500 }, },
    { cmd: 'game.table_hide_badge_borders', params: { seatId: 3, status: 'sb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_hide_badge_borders', params: { seatId: 4, status: 'bb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_message', params: { text: { english: "The <color><yellow>action starts<color> with the player to the left of the <color><yellow>Big Blind<color>, which is <color><yellow>you<color>, in this example. This is the first stage of the game, known as the <color><yellow>'Pre-flop'<color>.", hindi: "खेल का action, <color><yellow>'Big Blind'<color> के बाईं ओर बैठे खिलाड़ी से शुरू होता है जो की इस उदाहरण में <color><yellow>आप<color> हैं। यह खेल का पहला चरण हैं जिसे <color><yellow>प्री-फ्लॉप<color> कहते हैं।" }, sound: { english: 'h1d11_en', hindi: 'h1d11_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 11 },
    { cmd: 'game.hide_arrows', params: { arrowNum: 'Two' }, delay: { english: 200, hindi: 200 } },
    { cmd: 'game.show_arrows', params: { arrowNum: 'Three' }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Dealer\n${tutorialUsersData.userName.firstUser} SB 5.00\n${tutorialUsersData.userName.secondUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards JC KC` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: { english: 4000, hindi: 4000 } },
    { cmd: 'game.hide_arrows', params: { arrowNum: 'Three' }, delay: { english: 7400, hindi: 7000 } },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "You have <color><yellow>King & Jack.<color> Now you can take three actions: <color><yellow>1. Call<color> - You call when you want to <color><yellow>match<color> the bet made by previous player (which is Ankita here).", hindi: 'आपके पास <color><yellow>बादशाह (K)<color> और <color><yellow>गुलाम (J)<color> हैं। अब आप <color><yellow>तीन action<color> ले सकते हैं: 1. <color><yellow>Call<color>: जब आप पिछले खिलाड़ी द्वारा लगाए गए सामान मूल्य के चिप्स को <color><yellow>bet<color> करना चाहते हैं तो आप <color><yellow>call<color> करते है।' }, sound: { english: 'h1d12_en', hindi: 'h1d12_hi' } }, delay: { english: 5000, hindi: 5000 }, screenNo: 12 },
    { cmd: 'game.wait', params: {}, delay: { english: 200, hindi: 100 }, },
    { cmd: 'game.wait', params: {}, delay: { english: 100, hindi: 100 }, },

    // show call button
    { cmd: 'game.toggle_controls_button', params: { show: false, toggleAudio: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_action_button', params: { fold: true, callAmount: 10, raise: true, actionButton: "Call", highlight: true, status: { seatId: 0, status: 'call', gameHandId: 0, timestamp: 0, isFolded: false } }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 195.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_call_action', params: { seatId: 0, betAmount: 10, stake: 190, numOfChips: 2 }, delay: { english: 6400, hindi: 7400 } },
    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_user_chips', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 195.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },

    // show raise button
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>2. Raise<color> - You raise when you want to <color><yellow>increase<color> the bet made by <color><yellow>previous player.<color>", hindi: '2. <color><yellow>Raise<color>: जब आप <color><yellow>पिछले खिलाड़ी<color> द्वारा लगाए गए कम से कम दोगुना/2x चिप्स को bet करना चाहते हैं तो आप raise करते है। ' }, sound: { english: 'h1d13_en', hindi: 'h1d13_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 13, skipPrevious: true },
    { cmd: 'game.show_action_button', params: { fold: true, callAmount: 10, raise: true, actionButton: "Raise", highlight: true, status: { seatId: 0, status: 'raise', gameHandId: 0, timestamp: 0, isFolded: false } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 195.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_call_action', params: { seatId: 0, betAmount: 20, stake: 180, numOfChips: 4 }, delay: { english: 5400, hindi: 7000 } },
    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_user_chips', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 195.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },

    // show fold button
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>3. Fold<color> - It means <color><yellow>not playing<color> that particular hand. This time, let’s <color><yellow>call!<color>", hindi: '3. <color><yellow>Fold<color>: अगर आप वो हैंड नहीं खेलना चाहते है तो , आप fold कर सकते है। चलिये इस बार <color><yellow>Call<color> करते है।' }, sound: { english: 'h1d14_en', hindi: 'h1d14_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 14, skipPrevious: true },
    { cmd: 'game.table_handle_player_blackout', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.show_fold_action', params: { seatId: 0, status: 'fold', gameHandId: 0, timestamp: 0, isFolded: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_action_button', params: { fold: true, callAmount: 10, raise: true, actionButton: "Fold", highlight: true, status: { seatId: 0, status: 'fold', gameHandId: 0, timestamp: 0, isFolded: true } }, delay: { english: 4500, hindi: 4500 } },
    { cmd: 'game.table_handle_player_blackout', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 } },

    // hide action buttons
    { cmd: 'game.reset_user_chips', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hide_action_button', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_dim_cards', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 195.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 1000, hindi: 1000 } },

    // current user turn
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [20.00, 200.00], "7": null, actionButton: "Call" }, "extraTurnTime": 25, "roundMaxBet": 10.00, "totalPot": 15.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (25 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 190.00, "betAmout": 10.00, "previousBetAmount": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true, numOfChips: 2 }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "previousPotAmount": 15, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.tutorial_button_hide', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 25.00` }, delay: { english: 0, hindi: 0 } },

    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Nikita <color><yellow>folds<color> and Arjun also<color><yellow> folds<color> as they did not like their cards.<color>", hindi: "निकिता<color><yellow> fold<color> करती है और अर्जुन भी <color><yellow>fold<color> करता है क्योंकि उन्हें अपने cards पसंद नहीं है ।" }, sound: { english: 'h1d15_en', hindi: 'h1d15_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 15 },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Fold", "userChips": 200.00, "betAmout": 0.00, "previousBetAmount": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "previousPotAmount": 25, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Folds` }, delay: { english: 500, hindi: 500 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.chating', params: { "userName": tutorialUsersData.userName.fourthUser, "message": "Hurry up, Bro!", "chatBubble": true, "avatarNumber": 104, "replyToMessageType": null, "replyToUsername": null, "replyToMessage": null, "voiceMessage": null, "voiceDuration": 0 }, delay: { english: 1500, hindi: 1500 }, },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Fold", "userChips": 200.00, "betAmout": 0.00, "previousBetAmount": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "previousPotAmount": 25, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Folds` }, delay: { english: 1000, hindi: 1000 } },

    // third user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.thirdUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 1800, hindi: 1500 } },
    { cmd: 'game.show_message', params: { text: { english: "Rahul <color><yellow>calls<color>. Ankita now has an extra option called <color><yellow>'Check'<color>, which means not putting in any additional chips and moving the game ahead, Ankita <color><yellow>checks.<color>", hindi: "राहुल ने कॉल किया। अंकिता के पास अब एक और विकल्प है<color><yellow> 'Check'<color>, मतलब बिना और चिप्स लगाये, खेल को आगे बढ़ाने का।, अंकिता <color><yellow>'check'<color> करती है।" }, sound: { english: 'h1d16_en', hindi: 'h1d16_hi' } }, delay: { english: 1500, hindi: 1000 }, screenNo: 16 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "Call", "userChips": 190.00, "betAmout": 10.00, "previousBetAmount": 5, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "SB", "isPlaying": true, numOfChips: 2 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "previousPotAmount": 25, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Calls 5.00 (by 5.00) \u003d\u003e TotalPot: 30.00` }, delay: { english: 8000, hindi: 4000 } },

    // fourth user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Check", "userChips": 190.00, "betAmout": 10.00, "previousBetAmount": 10, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "BB", "isPlaying": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Checks ` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "previousPotAmount": 30, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1500 } },

    { cmd: 'game.show_message', params: { text: { english: "Now the second stage, known as the <color><yellow>'Flop'<color> begins. <color><yellow>Three cards<color> open on the table.", hindi: "अब खेल का दूसरा चरण, जिसे<color><yellow> 'फ्लॉप' (Flop)<color> कहते हैं, शुरू होता है। टेबल पर तीन cards खुलते हैं।" }, sound: { english: 'h1d17_en', hindi: 'h1d17_hi' } }, delay: { english: 200, hindi: 200 }, screenNo: 17, journeyStarted: 'preflop' },
    { cmd: 'game.reset_hand_strength', params: { }, delay: { english: 3800, hindi: 4800 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [JD, 9C, 2C]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC"], previousHighlights: [] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }] }, "dealerCardsRit": { }, highlights: ['JD'] }, previousParams: { "dealerCards": { }, "dealerCardsRit": { }, highlights: [] }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.show_flop_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "CLUBS", "value": "KING" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: { english: 1500, hindi: 1800 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "previousPotAmount": 30, "potAmountList": [30.00], "previousPotAmountList": [0], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },

    // next round starts - flop
    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Look at the hand rankings, you have a pair of Jacks & also a <color><yellow>chance to make a Flush.<color>", hindi: "<color><yellow>'हैंड रैंकिंग'<color> को देखिये, आपके पास <color><yellow>गुलाम का एक (Pair)<color> है और साथ में 'फ्लश' बनाने का भी मौका है।" }, sound: { english: 'h1d18_en', hindi: 'h1d18_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 18 },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.table_toggle_hand_strength_meter', params: { hideModal: true }, delay: { english: 0, hindi: 0 }, },

    { cmd: 'game.table_show_hand_pointer', params: { key: 'handStrength' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_review_user_ranking', params: { text: 'reviewRanking' }, delay: { english: 0, hindi: 0 }, userAction: 'userHandStrengthClicked' },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hide_review_user_ranking', params: { }, delay: { english: 3000, hindi: 3000 } },
    { cmd: 'game.show_message', params: { text: { english: "The two players before you <color><yellow>'Check'<color>, and you<color><yellow> 'Check'<color> as well.", hindi: "आपसे पहले दो खिलाड़ियों ने<color><yellow> 'check'<color> किया और आप भी <color><yellow>'check'<color> करते हैं। " }, sound: { english: 'h1d19_en', hindi: 'h1d19_hi' } }, delay: { english: 100, hindi: 100 }, screenNo: 19, skipPrevious: true },

    // third user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.thirdUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 1200, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "Check", "userChips": 190.00, "betAmout": 0, "previousBetAmount": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Checks ` }, delay: { english: 0, hindi: 0 } },

    // fourth user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 1200, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Check", "userChips": 190.00, "betAmout": 0, "previousBetAmount": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Checks ` }, delay: { english: 0, hindi: 0 } },

    // current user turn
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [20.00, 190.00], "7": null, actionButton: "Check" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 30.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn', skipPrevious: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Check", "userChips": 190.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Checks ` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, previousPotAmount: 30, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },

    // show turn cards
    { cmd: 'game.show_message', params: { text: { english: "Now the third stage, known as <color><yellow>'Turn'<color> begins. One more card opens on the table.", hindi: "अब तीसरा चरण, <color><yellow>'टर्न' (Turn)<color> शुरू होता है और टेबल पर एक और card खुलता है।" }, sound: { english: 'h1d20_en', hindi: 'h1d20_hi' } }, delay: { english: 3000, hindi: 3000 }, screenNo: 20 },
    { cmd: 'game.wait', params: {}, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [8H]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }] }, "dealerCardsRit": {}, highlights: ['JD'] }, previousParams: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }] }, "dealerCardsRit": { }, highlights: ['JD'] }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, previousPotAmount: 30, "potAmountList": [30.00], "previousPotAmountList": [30], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_turn_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 2500, hindi: 1500 }, },

    // next round starts - turn
    // third user turn
    { cmd: 'game.show_message', params: { text: { english: "Rahul makes a <color><yellow>raise<color> of <color><yellow>60 chips<color>. Ankita <color><yellow>folds.<color>", hindi: "राहुल <color><yellow>60 चिप्स के साथ 'Raise'<color> करता है और अंकिता <color><yellow>fold<color> करती है। " }, sound: { english: 'h1d21_en', hindi: 'h1d21_hi' } }, delay: { english: 800, hindi: 800 }, screenNo: 21 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, previousPotAmount: 30, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.thirdUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "Raise", "userChips": 130.00, "betAmout": 60, previousBetAmount: 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 90.00, previousPotAmount: 30, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Raises To 60 (by 60) \u003d\u003e TotalPot: 90.00` }, delay: { english: 500, hindi: 500 } },

    // fourth user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Fold", "userChips": 190.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.throw_object', params: { "objectId": "104", "toSeatId": 3, "fromSeatId": 4, "message": "Success." }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Folds ` }, delay: { english: 1500, hindi: 1500 } },

    // current user turn
    { cmd: 'game.toggle_controls_button', params: { show: false, toggleAudio: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "You have the top pair, so <color><yellow>you Call.<color>", hindi: "आपके पास <color><yellow>टॉप (Pair)<color> है इसलिए <color><yellow>आप 'call'<color> करते हैं। " }, sound: { english: 'h1d22_en', hindi: 'h1d22_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 22 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [60], "5": [80, 190.00], "7": null, actionButton: "Call" }, "extraTurnTime": 20, "roundMaxBet": 60, "totalPot": 70.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn', skipPrevious: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 130.00, "betAmout": 60, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, previousPotAmount: 90, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 60 (by 60) \u003d\u003e TotalPot: 150.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.tutorial_button_hide', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Fold", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "Raise", "isPlaying": false }, { "seatId": 5, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "Call", "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, previousPotAmount: 150, "potAmountList": [150.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 100, hindi: 100 } },

    // next round starts - river
    { cmd: 'game.show_message', params: { text: { english: "Now the fourth stage, known as <color><yellow>'River'<color> begins. The last card opens on the table.", hindi: "अब चौथा चरण जिसे <color><yellow>'रिवर' (River)<color> कहते हैं, शुरू होता है। टेबल पर आखिरी card खुलता है। " }, sound: { english: 'h1d23_en', hindi: 'h1d23_hi' } }, delay: { english: 6500, hindi: 4500 }, screenNo: 23 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [5C]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC", "KC"], previousHighlights: ["JC"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }], "RIVER": [{ "suit": "CLUBS", "value": "FIVE" }] }, "dealerCardsRit": {}, highlights: ['9C', '2C', '5C'] }, previousParams: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }] }, "dealerCardsRit": {}, highlights: ['JD'] }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, previousPotAmount: 150, "potAmountList": [150.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_river_placeholder', params: {}, delay: { english: 400, hindi: 400 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_review_user_ranking', params: { text: 'observeHandStrenth' }, delay: { english: 0, hindi: 0 } },
    // hand_strength used for previous action
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "KING" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "CLUBS", "value": "FIVE" }, { "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "handRank": "Flush", "handInfo": "Flush: Flush of 9 2 5 J and K" } }, delay: { english: 3500, hindi: 2000 } },
    { cmd: 'game.hide_review_user_ranking', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 100, hindi: 800 } },

    // third user turn
    { cmd: 'game.show_message', params: { text: { english: "Rahul <color><yellow>'Checks'<color>.", hindi: "राहुल <color><yellow>'Check'<color> करता है।" }, sound: { english: 'h1d24_en', hindi: 'h1d24_hi' } }, delay: { english: 200, hindi: 200 }, screenNo: 24 },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.thirdUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "Check", "userChips": 130.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Checks ` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Fold", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "Raise", "isPlaying": false }, { "seatId": 5, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "Call", "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "You've made a Flush, so you can either <color><yellow>Raise<color> or go <color><yellow>'All-in'<color>, which means putting all your chips in the middle.", hindi: "आपने <color><yellow>फ्लश<color> बनाया है, इसलिए आप या तो <color><yellow>Raise<color> कर सकते हैं या <color><yellow>'ऑल-इन'(All-in)<color> कर सकते हैं, जिसका मतलब है कि अपने सभी चिप्स को बीच में रखना।" }, sound: { english: 'h1d25_en', hindi: 'h1d25_hi' } }, delay: { english: 800, hindi: 800 }, screenNo: 25 },
    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hide_all_in_triangle', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, previousPotAmount: 150, "potAmountList": [150.00], "previousPotAmountList": [150], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Fold", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "Raise", "isPlaying": false }, { "seatId": 5, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "Call", "isPlaying": false }], "isGameStarted": true }, delay: { english: 1200, hindi: 1200 } },
    { cmd: 'game.reset_raise_value', params: { raiseValue: 20 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: false, toggleAudio: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [20.00, 130.00], "7": null, actionButton: "Raise" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 150.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },

    // custom gameplay events
    { cmd: 'game.custom_raise_gameplay', params: {}, delay: { english: 0, hindi: 0 }, gameplayNum: 1 },
    { cmd: 'game.show_message', params: { text: { english: 'Rahul <color><yellow>Calls.<color>', hindi: "राहुल <color><yellow>'Call'<color> करता है ।" }, sound: { english: 'h1d26_en', hindi: 'h1d26_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 26 },
    { cmd: 'game.table_placeholders_fade_out', params: { opacity: 1 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 100, hindi: 100 }, },
    { cmd: 'game.show_player_chips', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_pot_amount', params: {}, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.custom_raise_gameplay', params: {}, delay: { english: 0, hindi: 0 }, gameplayNum: 2 },
    { cmd: 'game.handle_custom_raise_play_pot_amount', params: {}, delay: { english: 1500, hindi: 1500 } },

    { cmd: 'game.table_placeholders_fade_out', params: { opacity: 0.4 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_message', params: { text: { english: "Now the final stage, <color><yellow>'Showdown'<color> takes place. Both the players have to show their cards.", hindi: "अब खेल का अंतिम चरण, <color><yellow>'शो डाउन' (Showdown)<color> शुरू होता है जिसमें दोनों खिलाड़ियों को अपने पत्ते दिखाने होते हैं।" }, sound: { english: 'h1d27_en', hindi: 'h1d27_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 27, journeyStarted: 'ftr' },
    { cmd: 'game.show_winner_overlay', params: { show: false, highlights: ["9C", "2C", "5C"], seatId: 0 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC", "KC"], previousHighlights: ["JC"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Mucks ` }, delay: { english: 0, hindi: 0 }, },

    { cmd: 'game.custom_raise_gameplay', params: {}, delay: { english: 0, hindi: 0 }, gameplayNum: 3 },

    { cmd: 'game.show_hole_cards', params: { "userCardListMap": { "4": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "TEN" }] } }, holeCardsEvent: holeCardsEventHand1, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Show Cards  [QH, 10D]` }, delay: { english: 7800, hindi: 6800 }, },

    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 1, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 2, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 3, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 4, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_message', params: { text: { english: "Rahul has <color><yellow>Q & 10<color>, which makes a <color><yellow>Straight<color>, but your <color><yellow>Flush<color> is a much stronger combination so you win this hand.", hindi: "राहुल के पास <color><yellow>'Q'<color> और <color><yellow>'10'<color> हैं, जिस से <color><yellow>'स्ट्रेट' (Straight)<color> बनता है।। लेकिन आपके पास <color><yellow>'फ्लश'(Flush)<color> है जो अधिक मजबूत Combination है। इसलिए आप ये 'हैंड' जीत जाते हैं।" }, sound: { english: 'h1d28_en', hindi: 'h1d28_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 28 },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["QH", "TD"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_sound_button', params: { show: false }, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.table_disable_strength_meter', params: { disabled: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_ranking', params: { show: true, ranking: 'Straight', sequence: '8,9,10,J,Q', seatId: 3, highlight: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: true, highlights: ["JD", "9C", "8H"], seatId: 3 }, delay: { english: 350, hindi: 350 }, },
    { cmd: 'game.table_disable_strength_meter', params: { disabled: true }, delay: { english: 3700, hindi: 3700 }, },
    { cmd: 'game.table_disable_strength_meter', params: { disabled: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_winner_overlay', params: { show: false, seatId: 3 }, delay: { english: 500, hindi: 500 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "KING" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "CLUBS", "value": "FIVE" }, { "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "handRank": "Flush", "handInfo": "Flush: Flush of 9 2 5 J and K" } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC", "KC"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_hand_ranking', params: { show: true, ranking: 'Flush', sequence: 'K,J,9,5,2', seatId: 0, highlight: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: true, highlights: ["9C", "2C", "5C"], seatId: 0 }, delay: { english: 3800, hindi: 3800 }, },
    { cmd: 'game.table_show_sound_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: false, seatId: 0 }, delay: { english: 0, hindi: 0 }, },

    // cumulativeWinnerInfo event is based on the raised amount
    { cmd: 'game.update_winner_seat_info', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.custom_winner_info_event', params: {}, delay: { english: 2000, hindi: 2000 } },

    { cmd: 'game.wait', params: {}, delay: { english: 3000, hindi: 3000 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "Congratulations! You've <color><yellow>won your first hand.<color> Now let's celebrate!", hindi: "<color><yellow>मुबारक हो!<color> आप अपना पहला 'हैंड' जीत चुके हैं। चलिए celebrate करते हैं।" }, sound: { english: 'h1d29_en', hindi: 'h1d29_hi' } }, delay: { english: 2500, hindi: 2500 }, screenNo: 29, journeyStarted: 'showdown' },
    { cmd: 'game.hide_all_in_triangle', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: [], previousHighlights: ["JC", "KC"] }, delay: { english: 2000, hindi: 1500 } },

    { cmd: 'game.show_tap_to_celebrate', params: { key: 'tapToCelebrate' }, delay: { hindi: 0, english: 0 } },
    { cmd: 'game.table_show_hand_pointer', params: { key: 'tapToCelebrate' }, delay: { english: 0, hindi: 0 }, userAction: 'tapToCelebrate' },
    { cmd: 'game.table_show_hand_pointer', params: { key: 'showSmily' }, delay: { english: 0, hindi: 0 }, userAction: 'showSmily' },
    { cmd: 'game.hide_tooltip', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 3000, hindi: 3000 }, },

    // reset data here
    { cmd: 'game.hide_placeholders', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_ranking', params: { show: false, highlight: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 101, username: tutorialUsersData.userName.currentUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 102, username: tutorialUsersData.userName.firstUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 103, username: tutorialUsersData.userName.secondUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 3, userId: 10556, avatarId: 104, username: tutorialUsersData.userName.thirdUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [] }, { seatId: 4, userId: 10557, avatarId: 105, username: tutorialUsersData.userName.fourthUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [] }], }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_first_hand_ending_modal', params: { }, delay: { english: 0, hindi: 0 }, userAction: 'firstHandEndingModal', },

    // SECOND HAND STARTS -
    { cmd: 'game.update_hand_id', params: { handId: Date.now() }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Let's play one more time.", hindi: "चलिए एक बार और खेलते हैं।" }, sound: { english: 'h2d1_en', hindi: 'h2d1_hi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 30, disablePrevious: true },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.wait', params: {}, delay: { english: 2000, hindi: 2000 }, },
    { cmd: 'game.show_message', params: { text: { english: "A new round of the <color><yellow>game begins.<color> The dealer button moves from <color><yellow>Arjun<color> to <color><yellow>Rahul<color> in <color><yellow>clockwise<color> direction.", hindi: "खेल का एक नया <color><yellow>round<color> शुरू होता है। <color><yellow>Dealer<color> बटन अर्जुन से राहुल की तरफ जाता है।" }, sound: { english: 'h2d2_en', hindi: 'h2d2_hi' } }, delay: { english: 3000, hindi: 3000 }, screenNo: 31, disablePrevious: true },
    { cmd: 'game.show_arrows', params: { arrowNum: 'One' }, delay: { english: 2800, hindi: 2800 } },
    { cmd: 'game.game_start', params: { "dealerSeatId": 4, "smallBlindSeatId": 5, "bigBlindSeatId": 0, "straddleSeatId": -1 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 3000, hindi: 1000 }, },
    { cmd: 'game.show_message', params: { text: { english: "Ankita is now <color><yellow>small blind<color> and you are <color><yellow>big blind<color> in this hand.", hindi: "अंकिता अब <color><yellow>small-blind<color> है और आप इस hand में <color><yellow>big-blind<color> हैं।" }, sound: { english: 'h2d3_en', hindi: 'h2d3_hi' } }, delay: { english: 2000, hindi: 2000 }, screenNo: 32 },
    { cmd: 'game.hide_arrows', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "SB", "userChips": 195.00, "betAmout": 5.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_player_badge_animation', params: { seatId: 4, status: 'sb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, previousPotAmount: 0, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "BB", "userChips": 190.00, "betAmout": 10.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_player_badge_animation', params: { seatId: 0, status: 'bb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, previousPotAmount: 5, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Dealer\n${tutorialUsersData.userName.fourthUser} SB 5.00\n${tutorialUsersData.userName.currentUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards 8H 9H ` }, delay: { english: 0, hindi: 0 } },
    holeCardsEventHand2,
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.table_hide_badge_borders', params: { seatId: 4, status: 'sb' }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_hide_badge_borders', params: { seatId: 0, status: 'bb' }, delay: { english: 0, hindi: 0 }, },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Nikita <color><yellow>raises<color> the bet by <color><yellow>20<color>. Arjun and Rahul folds.", hindi: "निकिता <color><yellow>20 chips<color> से <color><yellow>'raise'<color> करती है। अर्जुन और राहुल <color><yellow>fold<color> करते है।" }, sound: { english: 'h2d4_en', hindi: 'h2d4_hi' } }, delay: { english: 500, hindi: 500 }, screenNo: 33 },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "BB", "userChips": 190.00, "betAmout": 10.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1500, hindi: 1500 } },

    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Raise", "userChips": 180.00, "betAmout": 20.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 35.00, previousPotAmount: 15, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 20.00 (by 20.00) \u003d\u003e TotalPot: 35.00` }, delay: { english: 1000, hindi: 1000 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 700, hindi: 700 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Fold", "userChips": 200.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 35.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Folds` }, delay: { english: 1000, hindi: 1000 } },

    // third user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.thirdUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Turn (20 secs)` }, delay: { english: 700, hindi: 700 } },
    { cmd: 'game.seat', params: { "seatId": 3, "caption": "Fold", "userChips": 200.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 35.00, previousPotAmount: 35, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.thirdUser} Folds` }, delay: { english: 1000, hindi: 1000 } },

    // fourth user turn
    { cmd: 'game.show_message', params: { text: { english: "Ankita decides to <color><yellow>call<color>. Our cards are not bad. Let’s<color><yellow> call<color> the bet.", hindi: "अंकिता <color><yellow>call<color> करती है। हमारे कार्ड खराब नहीं हैं। तो हम <color><yellow>कॉल(CALL)<color> करते है" }, sound: { english: 'h2d5_en', hindi: 'h2d5_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 34 },
    { cmd: 'game.reset_hand_strength', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_call_action', params: { seatId: 0, betAmount: 10, stake: 190 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_call_action', params: { seatId: 1, betAmount: 20, stake: 180 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_call_action', params: { seatId: 4, betAmount: 5, stake: 195 }, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Call", "userChips": 180.00, "betAmout": 20, previousBetAmount: 5, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "SB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 50.00, previousPotAmount: 35, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Folds` }, delay: { english: 1000, hindi: 1000 } },

    // current user turn
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [10.00, 190.00], "7": null, actionButton: "Call" }, "extraTurnTime": 8, "roundMaxBet": 20.00, "totalPot": 50.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 180.00, "betAmout": 20.00, previousBetAmount: 10, "userName": tutorialUsersData.userName.currentUser, "lastAction": "BB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, previousPotAmount: 50, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 20.00 (by 20.00) \u003d\u003e TotalPot: 60.00` }, delay: { english: 800, hindi: 800 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, previousPotAmount: 60, "potAmountList": [60], "potAmountListRit": null, previousPotAmountList: [0], "isRoundEnd": true }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Flop<color> cards are dealt. Ankita <color><yellow>raises<color> the bet by <color><yellow>30.<color>", hindi: "टेबल पर <color><yellow>flop cards<color> खुलते है। है। अंकिता 30 chips से <color><yellow>raise<color> करती है।" }, sound: { english: 'h2d6_en', hindi: 'h2d6_hi' } }, delay: { english: 500, hindi: 500 }, screenNo: 35 },
    { cmd: 'game.reset_hand_strength', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [6H, 2C, 7H]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }] }, "dealerCardsRit": {} }, previousParams: { "dealerCards": { }, "dealerCardsRit": {} }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, previousPotAmount: 60, "potAmountList": [60], "previousPotAmountList": [0], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    // hand_strength used for prev event
    { cmd: 'game.hand_strength', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }], "tableCards": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "SIX" }, { "suit": "HEARTS", "value": "SEVEN" }], "handRank": "HighCard", "handInfo": "High Card: A high" } }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.show_flop_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },

    // next round turn
    // fourth user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Raise", "userChips": 150.00, "betAmout": 30.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 90.00, previousPotAmount: 60, "potAmountList": [60], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Calls 30.00 (by 30.00) \u003d\u003e TotalPot: 90.00` }, delay: { english: 1000, hindi: 1000 } },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "We have a chance to make a <color><yellow>straight<color> or <color><yellow>flush<color>, so, let's <color><yellow>call<color>.", hindi: "हमारे पास <color><yellow>straight<color> और <color><yellow>flush<color> बनाने का मौक़ा है। चलिए हम <color><yellow>call<color> करते है।" }, sound: { english: 'h2d7_en', hindi: 'h2d7_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 36 },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Raise", "userChips": 150.00, "betAmout": 30.00, previousBetAmount: 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },

    { cmd: 'game.wait', params: {}, delay: { english: 4000, hindi: 4000 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [30], "5": [30, 150.00], "7": null, actionButton: "Call" }, "extraTurnTime": 8, "roundMaxBet": 20, "totalPot": 120.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 150.00, "betAmout": 30, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 120.00, previousPotAmount: 90, "potAmountList": [60], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls` }, delay: { english: 500, hindi: 500 } },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Nikita folds. The <color><yellow>fourth card (turn)<color> opens. Ankita <color><yellow>checks<color> and You <color><yellow>check<color> as well.", hindi: "निकिता <color><yellow>fold<color> करती है। चौथा card <color><yellow>Turn<color> खुलता है । अंकिता check करती है और हम भी <color><yellow>check<color> करते है ।" }, sound: { english: 'h2d8_en', hindi: 'h2d8_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 37 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Fold", "userChips": 180.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Folds` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 120.00, previousPotAmount: 120, "potAmountList": [120], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [2D]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }], "TURN": [{ "suit": "DIAMONDS", "value": "TWO" }] }, "dealerCardsRit": {} }, previousParams: { "dealerCards": { "FLOP": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }] }, "dealerCardsRit": {} }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_turn_placeholder', params: {}, delay: { english: 200, hindi: 200 }, },

    // next round flop
    // fourth user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Check", "userChips": 150.00, "betAmout": 0, previousBetAmount: 30, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 120.00, previousPotAmount: 120, "potAmountList": [120], "previousPotAmountList": [60], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Checks` }, delay: { english: 1000, hindi: 1000 } },

    // current user turn
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [30, 150.00], "7": null, actionButton: "Check" }, "extraTurnTime": 8, "roundMaxBet": 20, "totalPot": 120.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Check", "userChips": 150.00, "betAmout": 0, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Checks` }, delay: { english: 800, hindi: 800 } },

    // card opens
    { cmd: 'game.show_message', params: { text: { english: "The <color><yellow>fifth card (river)<color> also opens.", hindi: "<color><yellow>5वा<color> कार्ड <color><yellow>River<color> भी खुलता है।" }, sound: { english: 'h2d9_en', hindi: 'h2d9_hi' } }, delay: { english: 1500, hindi: 1500 }, screenNo: 38 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [10D]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }], "TURN": [{ "suit": "DIAMONDS", "value": "TWO" }], "RIVER": [{ "suit": "DIAMONDS", "value": "TEN" }] }, "dealerCardsRit": {}, highlights: ['6H', '7H', 'TD'] }, previousParams: { "dealerCards": { "FLOP": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }], "TURN": [{ "suit": "DIAMONDS", "value": "TWO" }] }, "dealerCardsRit": {} }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 120.00, previousPotAmount: 120, "potAmountList": [120.00], "previousPotAmountList": [120], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_river_placeholder', params: {}, delay: { english: 2200, hindi: 2200 }, },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["8H", "9H"], previousHighlights: [] }, delay: { english: 0, hindi: 0 } },
    // hand_strength used for prev event
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }], "tableCards": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "SEVEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "SIX" }, { "suit": "HEARTS", "value": "SEVEN" }], "handRank": "HighCard", "handInfo": "High Card: A high" } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }], "tableCards": [{ "suit": "HEARTS", "value": "SIX" }, { "suit": "HEARTS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }, { "suit": "HEARTS", "value": "SIX" }, { "suit": "HEARTS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "handRank": "Straight", "handInfo": "Straight" } }, delay: { english: 1000, hindi: 1000 } },

    // next round river
    // fourth user turn
    { cmd: 'game.show_message', params: { text: { english: "Ankita <color><yellow>raises<color> the bet by <color><yellow>60<color>. Look at the hand ranking, we have a <color><yellow>straight<color> from <color><yellow>6 to 10<color>, so let's <color><yellow>call<color>.", hindi: "अंकिता <color><yellow>60 chips<color> से raise करती है। हैंड रैंकिंग को देखिए, हमने <color><yellow>6<color> से <color><yellow>10<color> तक <color><yellow>straight<color> बनाया है इसलिए हम यहाँ call करते है।" }, sound: { english: 'h2d10_en', hindi: 'h2d10_hi' } }, delay: { english: 0, hindi: 0 }, screenNo: 39 },
    { cmd: 'game.table_placeholders_fade_out', params: { opacity: 1 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 120.00, previousPotAmount: 120, "potAmountList": [120.00], "previousPotAmountList": [120], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["8H", "9H"], previousHighlights: [] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: false, highlights: ["6H", "7H", "TD"], seatId: 0 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.fourthUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_reset_user_turn_timing', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Turn (20 secs)` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.seat', params: { "seatId": 4, "caption": "Raise", "userChips": 90.00, previousBetAmount: 0, "betAmout": 60, "userName": tutorialUsersData.userName.fourthUser, "lastAction": "None", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 180.00, previousPotAmount: 120, "potAmountList": [120.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Calls 60 (by 60) \u003d\u003e TotalPot: 180.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 180.00, previousPotAmount: 180, "potAmountList": [120.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.wait', params: {}, delay: { english: 4000, hindi: 4000 }, },

    // current user turn
    { cmd: 'game.toggle_controls_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [60], "5": [60, 150.00], "7": null, actionButton: "Call" }, "extraTurnTime": 8, "roundMaxBet": 20, "totalPot": 180.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userAction: 'userTurn' },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 90.00, "betAmout": 60, previousBetAmount: 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "None", "isPlaying": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 240.00, previousPotAmount: 240, "potAmountList": [240.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.toggle_controls_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls` }, delay: { english: 500, hindi: 500 } },

    // showdown begins
    { cmd: 'game.table_placeholders_fade_out', params: { opacity: 0.4 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 0, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 1, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 2, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 3, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_player_status', params: { seatId: 4, status: 'none', gameHandId: 0, timestamp: 0, isFolded: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.show_message', params: { text: { english: "Now the <color><yellow>showdown<color> begins. Ankita wins as she has a <color><yellow>full house<color>, which beats our <color><yellow>straight<color>.", hindi: "अब <color><yellow>'शो डाउन' (Showdown)<color> शुरू होता है।अंकिता ये हैंड जीत जाती है क्योंकि उसका <color><yellow>full house<color> बनता है जो की हमारे <color><yellow>straight<color> से अधिक strong हैंड है ।" }, sound: { english: 'h2d11_en', hindi: 'h2d11_hi' } }, delay: { english: 1500, hindi: 1500 }, screenNo: 40 },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 90.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 90.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_hole_cards', params: { "userCardListMap": { "1": [{ "suit": "HEARTS", "value": "EIGHT" }, { "suit": "HEARTS", "value": "NINE" }], "5": [{ "suit": "CLUBS", "value": "SIX" }, { "suit": "DIAMONDS", "value": "SIX" }] } }, holeCardsEvent: holeCardsEventHand2, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.fourthUser} Show Cards  [6C, 6D]` }, delay: { english: 2000, hindi: 2000 } },

    { cmd: 'game.table_show_sound_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["6C", "6D"], previousHighlights: ["8H", "9H"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_disable_strength_meter', params: { disabled: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_ranking', params: { show: true, ranking: 'Full House', sequence: '6,6,6,2,2', seatId: 4, highlight: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: true, highlights: ["6H", "2C", "2D"], seatId: 4 }, delay: { english: 350, hindi: 350 }, },
    { cmd: 'game.table_disable_strength_meter', params: { disabled: true }, delay: { english: 3500, hindi: 3500 }, },
    { cmd: 'game.show_winner_overlay', params: { show: false, seatId: 4 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_disable_strength_meter', params: { disabled: false }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_ranking', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["8H", "9H"], previousHighlights: ["6C", "6D"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.table_show_hand_ranking', params: { show: true, ranking: 'Straight', sequence: '6,7,8,9,10', seatId: 0, highlight: true }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.show_winner_overlay', params: { show: true, highlights: ["6H", "7H", "TD"], seatId: 0 }, delay: { english: 3000, hindi: 3000 }, },
    { cmd: 'game.table_show_sound_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_winner_overlay', params: { show: false, seatId: 0 }, delay: { english: 0, hindi: 0 }, },

    { cmd: 'game.dealer_chat', params: { "dealerMessage": `Winner-Info: ${tutorialUsersData.userName.fourthUser} Actual: 130.00 From Pot: 240.00 with Full House` }, delay: { english: 500, hindi: 500 } },

    { cmd: 'game.chating', params: { "userName": tutorialUsersData.userName.firstUser, "message": "Woah buddy! tough one, cant do anything there", "chatBubble": true, "avatarNumber": 101, "replyToMessageType": null, "replyToUsername": null, "replyToMessage": null, "voiceMessage": null, "voiceDuration": 0 }, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.toggle_controls_button', params: { show: false, toggleAudio: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Although we didn’t win this hand but lets <color><yellow>congratulate<color> Ankita by sending her <color><yellow>throwables!<color>", hindi: "हालाकी हम ये हैंड नहीं जीत पाये, लेकिन अंकिता को <color><yellow>throwables<color> भेजकर बधाई देते है।" }, sound: { english: 'h2d12_en', hindi: 'h2d12_hi' } }, delay: { english: 2000, hindi: 2000 }, screenNo: 41 },
    { cmd: 'game.cumulativeWinnerInfo', params: { "cumulativePotAmount": 130.00, "cumulativePotAmountWithoutRake": 130.00, "winnersData": [{ "userName": tutorialUsersData.userName.fourthUser, "seatId": 4, "cumulativeProfitLoss": 130 }] }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 90.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 4, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.thirdUser, "lastAction": null, "isPlaying": false }, { "seatId": 5, "caption": "Inuse", "userChips": 330.00, "betAmout": 0, "userName": tutorialUsersData.userName.fourthUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.table_show_hand_pointer', params: { key: 'opponentDetails' }, delay: { english: 0, hindi: 0 }, userAction: 'opponentDetails' },
    { cmd: 'game.table_show_hand_pointer', params: { key: 'throwObject' }, delay: { english: 0, hindi: 0 }, userAction: 'throwObject' },

    { cmd: 'game.wait', params: {}, delay: { english: 1500, hindi: 1500 }, },

    { cmd: 'game.hide_placeholders', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.table_show_hand_ranking', params: { show: false, highlight: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_second_hand_ending_modal', params: { }, delay: { english: 0, hindi: 0 }, userAction: 'secondHandEndingModal' },

  ],
  resetGamePlay: [
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 1200, hindi: 1200 } },
  ]
}
