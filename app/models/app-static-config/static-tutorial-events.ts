import { getSource } from "../../utils/load-images/images.utils"

export const tutorialUsersData = {
  userName: {
    currentUser: 'Kanika',
    firstUser: 'Rahul',
    secondUser: 'Ankita',
  }
}

export const tutorialConfig = {
  userSeats: [
    {
      seatId: 0,
      userId: 10552,
      avatarId: 32,
      username: tutorialUsersData.userName.currentUser,
      stake: 250,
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
    bigBlind: 4,
    smallBlind: 2,
    numberOfSeats: 3,
    isExtraTimeEnabled: true,
    miniGameTypeId: 1,
    gameType: 'Tutorial',
    maxSize: 3,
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
    minBuyIn: 250,
    handId: 10000
  },
  learningVideo: {
    audience: 'Beginner',
    description:
      'Seekhiye poker ke basic elements, jaise ki community cards kya hote hain, ye flop, turn, aur river kya hota hai aur jaane is course mein kya kya sikhaya jaega. ',
    duration: '2 Min',
    gameType: 'NLH',
    id: '617fcd9fb15396218b892732',
    language: 'Hindi',
    lessonId: '617fcd9fb15396218b892732',
    order: 1,
    thumbnail: getSource(require('../../screens/poker-tables/poker-modals/poker-modal-close-tutorial/assets/tutorial-image-1.jpg')),
    title: 'Call, Raise, Fold',
    type: 'video',
    videoId: 'e1-aWCnNFfU',
    videoURL: 'https://www.youtube.com/watch?v=e1-aWCnNFfU',
  },
  events: [
    { cmd: 'game.show_hand_strength_meter', params: { }, delay: 0 },
    { cmd: 'game.show_your_seat_image', params: { show: true }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "You will be automatically seated at the <color><yellow>bottom of the screen<color>. You have <icon>chip-icon<icon> 200 chips to play.", hindi: "आप स्वयं ही स्क्रीन में <color><yellow>नीचे की ओर<color> बैठे होंगे। आपके पास खेलने के लिए <icon>chip-icon<icon> 200 चिप्स हैं।" }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 6000, screenNo: 1 },
    { cmd: 'game.game_start', params: { "dealerSeatId": 1, "smallBlindSeatId": 1, "bigBlindSeatId": 2, "straddleSeatId": -1 }, delay: 0 },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 32, username: tutorialUsersData.userName.currentUser, stake: 250, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 32, username: tutorialUsersData.userName.firstUser, stake: 250, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 32, username: tutorialUsersData.userName.secondUser, stake: 250, level: '', device: '', location: '', state: 'none', cards: [], },], }, delay: 0 },
    { cmd: 'game.show_your_seat_image', params: { show: false }, delay: 500 },
    { cmd: 'game.show_message', params: { text: { english: "Your <color><yellow>opponents are Rahul and Ankita<color>. Between 2 to 6 players can join a table.", hindi: "आपके <color><yellow>प्रतियोगी<color> हैं <color><yellow>राहुल<color> और अंकिता। एक टेबल में <color><yellow>2 से 6 खिलाड़ी<color> शामिल हो सकते हैं।" }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 0, screenNo: 2 },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 2, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 1, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: 0 },
    { cmd: 'game.wait', params: {}, delay: 6000, },
    { cmd: 'game.show_message', params: { text: { english: "The game is played clockwise. <color><yellow>2 cards are dealt to each player from the Dealer position marked 'D'<color>. Five more cards are revealed during the course of the game.", hindi: "खेल घड़ी की गति की दिशा में <color><yellow>(Clockwise)<color> खेला जाता है। प्रत्येक खिलाड़ी को 'D' से चिन्हित डीलर (Dealer) से शुरू कर के 2 पत्ते (Cards) बांटे जाते हैं। खेल के दौरान पांच और पत्ते सामने आते हैं।" }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 8000, screenNo: 3 },
    { cmd: 'game.show_message', params: { text: { english: "The objective is to make the <color><yellow>best 5-card combination to win the hand<color> (round).", hindi: 'खेल का उद्देश्य Best <color><yellow>5-पत्तों<color> का Combination बनाना होता है।' }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 6000, screenNo: 4 },
    { cmd: 'game.show_message', params: { text: { english: "The two players sitting to the left of the 'D' are <color><yellow>Small Blind (SB) and Big Blind (BB)<color>, who put compulsory bets at the start of every hand.", hindi: "डीलर (D) से बाईं ओर बैठ दो खिलाड़ी '<color><yellow>Small Blind<color>' और '<color><yellow>Big Blind<color>' हैं जिनका प्रत्येक 'हैंड' की शुरुआत में 'बेट' (Bet) लगाना आवश्यक होता है।" }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 0, screenNo: 5 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "SB", "userChips": 245.00, "betAmout": 5.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "SB", "isPlaying": true }, delay: 0 },
    { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }] }, delay: 0 },
    { cmd: 'game.player_info', params: { "playerCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "betPerRound": 0, "userBestHand": null, "extraHandTime": 11 }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 4500 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "BB", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "BB", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 3500 },
    { cmd: 'game.show_message', params: { text: { english: "The <color><yellow>action starts<color> with the player to the left of the Big Blind, <color><yellow>you, in this example<color>. This is the first stage of the game, known as the <color><yellow>'Pre-flop'<color>.", hindi: "खेल का action, 'Big Blind' के बाईं ओर बैठे खिलाड़ी से शुरू होता है जो की इस उदाहरण में आप हैं। यह खेल का पहला चरण हैं जिसे प्री-फ्लॉप <color><yellow>(Pre-flop)<color> कहते हैं।" }, sound: { english: 'specialThemeAnthem', hindi: '' } }, delay: 0, screenNo: 6 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Dealer\n${tutorialUsersData.userName.firstUser} SB 5.00\n${tutorialUsersData.userName.secondUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards JC KC` }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: 6500 },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "You have King-Jack. Now you can take three actions: <color><yellow>1. Call<color> - Put the same number of chips as BB, <color><yellow>2. Raise<color> - put 2x the chips as BB, <color><yellow>3. Fold<color> - exit the hand. You <color><yellow>Call<color>!", hindi: 'आपके पास (K) और (J) हैं। आप तीन action ले सकते हैं:(Call): Big Blind के सामान मूल्य के चिप्स को bet करना. (Raise): Big Blind से दोगुना/2x चिप्स लगाना. (Fold): हैंड से बाहर आना. आपने ‘Call’ decide किया' }, sound: { english: 'chipCollection', hindi: '' } }, delay: 0, screenNo: 7 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [20.00, 250.00], "7": null, actionButton: "Call" }, "extraTurnTime": 20, "roundMaxBet": 10.00, "totalPot": 15.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 25.00` }, delay: 500 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Small Blind calls<color>. Big Blind now has an extra option called <color><yellow>'Check'<color>, which means not putting in any additional chips. <color><yellow>BB Checks.<color>", hindi: "Small Blind ने कॉल किया। Big Blind के पास अब एक और विकल्प है, अतिरिक्त चिप्स ना लगाने का। अतः, Big Blind <color><yellow>'चेक'<color> करता है।" } }, delay: 0, screenNo: 8 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 5.00 (by 5.00) \u003d\u003e TotalPot: 30.00` }, delay: 4000 },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: 1500 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [JD, 9C, 2C]" }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "Now the second stage, known as <color><yellow>'the Flop'<color> begins. Three cards are opened on the table.", hindi: "अब खेल का दूसरा चरण, जिसे 'फ्लॉप' <color><yellow>(Flop)<color> कहते हैं, शुरू होता है। टेबल पर तीन पत्ते खुलते हैं।" } }, delay: 0, screenNo: 9 },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC"] }, delay: 0 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }] }, "dealerCardsRit": { }, highlights: ['JD'] }, delay: 2500 },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "CLUBS", "value": "KING" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: 2500 },

    // next round starts - flop
    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Look at the hand rankings, you have a pair of Jacks & also a <color><yellow>chance to make a Flush.<color>", hindi: "हैंड रैंकिंग' को देखिये, आपके पास <color><yellow>गुलाम का एक जोड़ा (Pair)<color> है और साथ में 'फ्लश' बनाने का भी मौका है।" } }, delay: 0, screenNo: 10 },
    { cmd: 'game.wait', params: {}, delay: 2500, },
    { cmd: 'game.show_review_user_ranking', params: { }, delay: 3500 },
    { cmd: 'game.hide_review_user_ranking', params: { }, delay: 500 },
    // show ranking modal here
    { cmd: 'game.hand_strength_meter', params: { show: true, timestamp: Date.now() }, delay: 4000 },
    { cmd: 'game.hand_strength_meter', params: { show: false, timestamp: Date.now() }, delay: 0 },
    { cmd: 'game.wait', params: {}, delay: 1500, },
    { cmd: 'game.show_message', params: { text: { english: "The two players before you <color><yellow>'Check'<color>, and <color><yellow>you 'Check' as well.<color>", hindi: "आपसे पहले दो खिलाड़ियों ने 'चेक' किया और आप भी <color><yellow>'चेक'<color> करते हैं।" } }, delay: 0, screenNo: 11 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: 0 },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: 0 },

    // current user turn
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [10.00, 240.00], "7": null, actionButton: "Check" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 30.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Check", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Checks ` }, delay: 1000 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 1000 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [8H]" }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "Now the third stage, known as <color><yellow>'the Turn'<color> begins. One more card is opened on the table.", hindi: "अब तीसरा चरण, 'टर्न' (Turn) शुरू होता है और टेबल पर एक और कार्ड खुलता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 12 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }] }, "dealerCardsRit": {}, highlights: ['JD'] }, delay: 2500 },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: 0 },
    { cmd: 'game.wait', params: {}, delay: 5000, },

    // next round starts - turn
    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Rahul makes a <color><yellow>Raise of 40 chips. Ankita folds.<color>", hindi: "राहुल <color><yellow>40 चिप्स के साथ 'Raise'<color> करता है और अंकिता 'फोल्ड' करती है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 13 },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Raise", "userChips": 200.00, "betAmout": 40, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Raise", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 70.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Raises To 40 (by 40) \u003d\u003e TotalPot: 70.00` }, delay: 0 },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Fold", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Folds ` }, delay: 3000 },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "You have the top pair, so <color><yellow>you Call.<color>", hindi: "आपके पास पत्तों की टॉप जोड़ी है इसलिए <color><yellow>आप 'कॉल'<color> करते हैं।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 14 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [40], "5": [80, 240.00], "7": null, actionButton: "Call" }, "extraTurnTime": 20, "roundMaxBet": 40, "totalPot": 70.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 40, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Raise", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 240.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }], "isGameStarted": true }, delay: 0 },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 200.00, "betAmout": 40, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 110.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 40 (by 40) \u003d\u003e TotalPot: 110.00` }, delay: 1000 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 110.00, "potAmountList": [110.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 0 },

    // next round starts - river
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [5C]" }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "Now the fourth stage, known as <color><yellow>'the River'<color> begins. The last card is opened on the table.", hindi: "अब चौथा चरण जिसे <color><yellow>'रिवर' (River)<color> कहते हैं, शुरू होता है। टेबल पर आखिरी कार्ड खुलता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 15 },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC", "KC"] }, delay: 0 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }], "RIVER": [{ "suit": "CLUBS", "value": "FIVE" }] }, "dealerCardsRit": {}, highlights: ['9C', '2C', '5C'] }, delay: 2500 },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "KING" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "CLUBS", "value": "FIVE" }, { "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "handRank": "Flush", "handInfo": "Flush: Flush of 9 2 5 J and K" } }, delay: 2500 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1500 },
    { cmd: 'game.show_message', params: { text: { english: "Rahul <color><yellow>“Checks”.<color>", hindi: "राहुल <color><yellow>'Check'<color> करता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 16 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: 3500 },

    { cmd: 'game.show_message', params: { text: { english: "You've made a Flush, so you can either <color><yellow>Raise or go 'All-in'<color>, which means putting all your chips in the middle.", hindi: "आपने एक <color><yellow>फ्लश बनाया<color> है, इसलिए आप या तो <color><yellow>Raise<color> कर सकते हैं या 'ऑल-इन' कर सकते हैं, जिसका मतलब है कि अपने सभी चिप्स को बीच में रखना।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 17 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [10.00, 200.00], "7": null, actionButton: "Raise" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 110.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.custom_gameplay', params: {}, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "Congratulations! You've <color><yellow>won your first hand.<color> Let's try another one, shall we? ", hindi: "मुबारक हो! आप अपना <color><yellow>पहला 'हैंड'<color> जीत चुके हैं। आइये एक और 'हैंड' खेला जाए। तो शुरू करें?" }, sound: { english: '', hindi: '' } }, delay: 3500, screenNo: 18 },
    { cmd: 'game.highlight_hole_cards', params: { highlights: [] }, delay: 0 },
    // reset data here
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: 0 },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: 0 },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: 1500 },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 32, username: tutorialUsersData.userName.currentUser, stake: 250.00, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 32, username: tutorialUsersData.userName.firstUser, stake: 250, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 32, username: tutorialUsersData.userName.secondUser, stake: 250, level: '', device: '', location: '', state: 'none', cards: [], },], }, delay: 0 },

    // SECOND HAND STARTS -
    { cmd: 'game.show_message', params: { text: { english: "Let's play one more time.", hindi: "चलिए एक बार और खेलते हैं।" } }, delay: 4000, screenNo: 22 },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 1, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 250.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }], "isGameStarted": false }, delay: 0 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "SB", "userChips": 245.00, "betAmout": 5.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "SB", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "BB", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "BB", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.game_start', params: { "dealerSeatId": 2, "smallBlindSeatId": 2, "bigBlindSeatId": 0, "straddleSeatId": -1 }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Dealer\n${tutorialUsersData.userName.secondUser} SB 5.00\n${tutorialUsersData.userName.currentUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards 3C AS ` }, delay: 0 },
    { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }] }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: 0 },

    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "A new round of the game has begun.", hindi: "खेल का एक नया <color><yellow>round<color> शुरू होता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 23 },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 240.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 25.00` }, delay: 1000 },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1500 },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Ankita has raised<color> the bet.", hindi: "अंकिता 20 से 'बेट' <color><yellow>raise<color> करती है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 24 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 230.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 40.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 20.00 (by 15.00) \u003d\u003e TotalPot: 40.00` }, delay: 3000 },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Our cards aren’t bad.<color> Let’s Call the bet.(CALL).", hindi: "हमारे कार्ड खराब नहीं हैं। <color><yellow>कॉल(CALL)<color> करते है" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 25 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [30.00, 240.00], "7": null, actionButton: "Call" }, "extraTurnTime": 8, "roundMaxBet": 20.00, "totalPot": 40.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 230.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 50.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 50.00` }, delay: 1000 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 500 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 220.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 60.00` }, delay: 1000 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [9C, QH, 2S]" }, delay: 0 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }] }, "dealerCardsRit": {} }, delay: 2500 },
    { cmd: 'game.show_message', params: { text: { english: "New community cards have been dealt. <color><yellow>Ankita has raised once again.<color>", hindi: "नये community कार्ड बाँटे गए है। अंकिता फिर से Raise करती है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 26 },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }], "tableCards": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "bestHandCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "handRank": "HighCard", "handInfo": "High Card: A high" } }, delay: 0 },

    // next round turn
    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 210.00, "betAmout": 20, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 80.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 20 (by 20) \u003d\u003e TotalPot: 80.00` }, delay: 3000 },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "This time <color><yellow>we have a weak hand.<color> It would be <color><yellow>wiser to fold (Fold).<color>", hindi: "इस बार हमारे पास कमजोर हैंड है। <color><yellow>Fold<color> करना ही उचित होगा।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 27 },
    { cmd: 'game.wait', params: {}, delay: 1000, },
    { cmd: 'game.hand_strength_meter', params: { show: true }, delay: 4000 },
    { cmd: 'game.hand_strength_meter', params: { show: false }, delay: 0 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [20], "5": [40, 230.00], "7": null, actionButton: "Fold" }, "extraTurnTime": 8, "roundMaxBet": 20, "totalPot": 80.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: 20000, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Fold", "userChips": 230.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Folds ` }, delay: 500 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 500 },
    { cmd: 'game.show_message', params: { text: { english: 'Your <color><yellow>opponent decides to call<color> in response.', hindi: "आपके प्रतियोगी प्रतिक्रिया में <color><yellow>कॉल(CALL)<color> करने का निर्णय लेते हैं।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 28 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 200.00, "betAmout": 20, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 100.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 20 (by 20) \u003d\u003e TotalPot: 100.00` }, delay: 1000 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 100.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 2500 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [KD]" }, delay: 0 },
    { cmd: 'game.show_message', params: { text: { english: "Another community card is dealt (the Turn)", hindi: "<color><yellow>एक और community<color> कार्ड(Turn) बाँटा जाता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 29 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "TURN": [{ "suit": "DIAMONDS", "value": "KING" }] }, "dealerCardsRit": {} }, delay: 3500 },

    // next round flop
    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Ankita has raised<color> the bet again.", hindi: "अंकिता फिर 20 से बैट<color><yellow>(bet)<color> बढ़ाती है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 30 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 180.00, "betAmout": 30, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 130.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 30 (by 30) \u003d\u003e TotalPot: 130.00` }, delay: 2000 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.show_message', params: { text: { english: "Rahul decides to call.", hindi: "राहुल कॉल<color><yellow>(CALL)<color> करने का निर्णय लेता है" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 31 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 170.00, "betAmout": 30, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": false }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 30 (by 30) \u003d\u003e TotalPot: 160.00` }, delay: 1000 },
    { cmd: 'game.wait', params: {}, delay: 1000, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [160.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 1000 },
    { cmd: 'game.wait', params: {}, delay: 1000, },

    { cmd: 'game.show_message', params: { text: { english: "The fifth card (the River) has been revealed.", hindi: "5वा <color><yellow>कार्ड(River)<color> भी खुलता है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 32 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [9H]" }, delay: 0 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "TURN": [{ "suit": "DIAMONDS", "value": "KING" }], "RIVER": [{ "suit": "HEARTS", "value": "NINE" }] }, "dealerCardsRit": {} }, delay: 3000 },

    // next round river
    // second user turns
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.show_message', params: { text: { english: "Both players decides to check.", hindi: "दोनों खिलाड़ी <color><yellow>Check<color> करने का निर्णय लेते हैं।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 33 },
    { cmd: 'game.wait', params: {}, delay: 500, },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: 500 },

    // first user turns
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": 20, "timerName": "playerHandTimer" }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: 1000 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 170.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: 0 },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [160.00], "potAmountListRit": null, "isRoundEnd": true }, delay: 1000 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Mucks ` }, delay: 0 },

    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>We had a good hand, but still would have lost.<color> Ankita turned out to have a better hand than ours and even Rahul i.e. <color><yellow>Straight.<color>", hindi: "हमारा हाथ अच्छा था, लेकिन फिर भी हम हार जाते। अंकिता के पास हमसे और राहुल से बेहतर हैंड<color><yellow>(Straight)<color> है।" }, sound: { english: '', hindi: '' } }, delay: 0, screenNo: 34 },

    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 1, "caption": "Fold", "userChips": 230.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 170.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }], "isGameStarted": true }, delay: 0 },
    { cmd: 'game.show_hole_cards', params: { "userCardListMap": { "2": [{ "suit": "HEARTS", "value": "TWO" }, { "suit": "DIAMONDS", "value": "TWO" }], "3": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }] } }, delay: 500 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Show Cards  [6H, 11H]` }, delay: 2000 },
    { cmd: 'game.winnerInfo', params: { "rit": false, "winnerDataList": [{ "potId": 0, "potAmount": 160.00, "potAmountAfterRake": 157.64, "winnerDetails": { "winnerList": [{ "playerName": tutorialUsersData.userName.secondUser, "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }], "tableCards": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "HEARTS", "value": "NINE" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "HEARTS", "value": "NINE" }], "handRank": "Straight", "handInfo": "Straight" }, "index": 1, "winAmountFromPot": 157.64, "actualWinAmount": 87.64 }], "kickerCards": [], "winnersHandInfo": "Straight" } }] }, delay: 0 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `Winner-Info: ${tutorialUsersData.userName.secondUser} Actual: 87.64 From Pot: 157.64 with Flush: 11 high` }, delay: 0 },
    { cmd: 'game.cumulativeWinnerInfo', params: { "cumulativePotAmount": 160.00, "cumulativePotAmountWithoutRake": 157.64, "winnersData": [{ "userName": tutorialUsersData.userName.secondUser, "seatId": 2, "cumulativeProfitLoss": 87.64 }] }, delay: 1000 },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 337.64, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 1, "caption": "Fold", "userChips": 230.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 170.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }], "isGameStarted": true }, delay: 2500 },
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: 0 },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: 0 },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: 1000 },
  ],
  resetGamePlay: [
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: 0 },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: 0 },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: 1500 },
  ]
}
