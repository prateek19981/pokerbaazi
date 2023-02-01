import { Device } from "@utils"
import { getSource } from "../../utils/load-images/images.utils"

export const tutorialUsersData = {
  userName: {
    currentUser: 'You',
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
    minBuyIn: 200,
    handId: 10000
  },
  events: [
    { cmd: 'game.show_hand_strength_meter', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_your_seat_image', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "You will be automatically seated at the <color><yellow>bottom of the screen<color>. You have <icon>chip-icon<icon> 200 chips to play.", hindi: "आप स्वयं ही स्क्रीन में <color><yellow>नीचे की ओर<color> बैठे होंगे। आपके पास खेलने के लिए <icon>chip-icon<icon> 200 चिप्स हैं।" }, sound: { english: 'H1D2English', hindi: 'H1D2Hindi' } }, delay: { english: 2000, hindi: 2000 }, screenNo: 1 },
    { cmd: 'game.wait', params: {}, delay: { english: 10, hindi: 10 }, },
    { cmd: 'game.show_tooltip', params: { title: "sound", slideInDirection: 'right', modalContainerStyle: { top: Device.tableShift }, customImageName: 'image_right_arrow_tooltip' }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.hide_tooltip', params: { }, delay: { english: 400, hindi: 400 } },
    { cmd: 'game.show_tooltip', params: { title: "Next  ", slideInDirection: 'right', modalContainerStyle: { top: (Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale)), }, customImageName: 'image_right_arrow_tooltip' }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.hide_tooltip', params: { }, delay: { english: 400, hindi: 400 } },
    { cmd: 'game.game_start', params: { "dealerSeatId": 1, "smallBlindSeatId": 1, "bigBlindSeatId": 2, "straddleSeatId": -1 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 32, username: tutorialUsersData.userName.currentUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 2, username: tutorialUsersData.userName.firstUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 28, username: tutorialUsersData.userName.secondUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], },], }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_your_seat_image', params: { show: false }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.show_message', params: { text: { english: "Your <color><yellow>opponents are Rahul and Ankita<color>. Between 2 to 6 players can join a table.", hindi: "आपके प्रतियोगी हैं <color><yellow>राहुल<color> और <color><yellow>अंकिता।<color> एक टेबल में <color><yellow>2 से 6 खिलाड़ी<color> शामिल हो सकते हैं।" }, sound: { english: 'H1D3English', hindi: 'H1D3Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 2 },
    { cmd: 'game.show_tooltip', params: { title: "pause", slideInDirection: 'left', modalContainerStyle: { top: (Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale)), left: 62 }, customImageName: 'image_left_arrow_tooltip', }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.hide_tooltip', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 10, hindi: 10 }, },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }, { "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 8000, hindi: 9000 }, },
    { cmd: 'game.show_message', params: { text: { english: "The game is played clockwise. <color><yellow>2 cards are dealt to each player from the Dealer position marked 'D'<color>. Five more cards are revealed during the course of the game.", hindi: "खेल घड़ी की दिशा में <color><yellow>(Clockwise)<color> खेला जाता है। प्रत्येक खिलाड़ी को <color><yellow>'D'<color> से चिन्हित <color><yellow>डीलर (Dealer)<color> से शुरू कर के <color><yellow>2 पत्ते (Cards)<color> बांटे जाते हैं। खेल के दौरान पांच और पत्ते सामने आते हैं।" }, sound: { english: 'H1D4English', hindi: 'H1D4Hindi' } }, delay: { english: 1000, hindi: 1000 }, screenNo: 3 },
    { cmd: 'game.wait', params: {}, delay: { english: 10, hindi: 10 }, },
    { cmd: 'game.show_arrows', params: { }, delay: { english: 5000, hindi: 5000 } },
    { cmd: 'game.show_dealer_animation', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 6000, hindi: 8000 }, },
    { cmd: 'game.hide_arrows', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "The objective of the game is to make the <color><yellow>best 5-card combination to win the hand<color> (round).", hindi: 'खेल का उद्देश्य Best <color><yellow>5-पत्तों<color> का <color><yellow>Combination<color> बनाना होता है।' }, sound: { english: 'H1D5English', hindi: 'H1D5Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 4 },
    { cmd: 'game.wait', params: {}, delay: { english: 7000, hindi: 7000 }, },
    { cmd: 'game.show_message', params: { text: { english: "The two players sitting to the left of the <color><yellow>'D'<color> are <color><yellow>Small Blind (SB)<color> and <color><yellow>Big Blind (BB)<color>, who put compulsory bets at the start of every hand.", hindi: "<color><yellow>डीलर (D)<color> से बाईं ओर बैठ दो खिलाड़ी <color><yellow>'Small Blind'<color> और <color><yellow>'Big Blind'<color> हैं जिनका प्रत्येक 'हैंड' की शुरुआत में <color><yellow>'बेट' (Bet)<color> लगाना आवश्यक होता है।" }, sound: { english: 'H1D6English', hindi: 'H1D6Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 5 },
    { cmd: 'game.wait', params: {}, delay: { english: 10, hindi: 10 }, },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "SB", "userChips": 195.00, "betAmout": 5.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "SB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.player_info', params: { "playerCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "betPerRound": 0, "userBestHand": null, "extraHandTime": 11 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 4500, hindi: 4500 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "BB", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "BB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 6500, hindi: 6500 } },
    { cmd: 'game.show_message', params: { text: { english: "The <color><yellow>action starts<color> with the player to the left of the Big Blind, which is <color><yellow>you, in this example<color>. This is the first stage of the game, known as the <color><yellow>'Pre-flop'<color>.", hindi: "खेल का action, <color><yellow>'Big Blind'<color> के बाईं ओर बैठे खिलाड़ी से शुरू होता है जो की इस उदाहरण में आप हैं। यह खेल का पहला चरण हैं जिसे <color><yellow>प्री-फ्लॉप (Pre-flop)<color> कहते हैं।" }, sound: { english: 'H1D7English', hindi: 'H1D7Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 6 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Dealer\n${tutorialUsersData.userName.firstUser} SB 5.00\n${tutorialUsersData.userName.secondUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards JC KC` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: { english: 12000, hindi: 14800 } },

    // current user turn
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "You have <color><yellow>King & Jack.<color> Now you can take three actions: <color><yellow>1. Call<color> - Put the same number of chips as BB, <color><yellow>2. Raise<color> - Put minimum 2x the chips as BB, <color><yellow>3. Fold<color> - Exit the hand. You decide to <color><yellow>Call<color>!", hindi: 'आपके पास <color><yellow>(K)<color> और <color><yellow>(J)<color> हैं। आप तीन action ले सकते हैं: <color><yellow>(Call)<color>: Big Blind के सामान मूल्य के चिप्स को bet करना. <color><yellow>(Raise)<color>: Big Blind से दोगुना/2x चिप्स लगाना. <color><yellow>(Fold)<color>: हैंड से बाहर आना. आपने <color><yellow>‘Call’<color> decide किया' }, sound: { english: 'H1D8English', hindi: 'H1D8Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 7 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [20.00, 200.00], "7": null, actionButton: "Call" }, "extraTurnTime": 25, "roundMaxBet": 10.00, "totalPot": 15.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 22, hindi: 28 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (25 secs)` }, delay: { english: 21500, hindi: 27500 }, userActionRequired: true, waitForTimeToEnd: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 25.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.wait', params: {}, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Small Blind calls<color>. Big Blind now has an extra option called <color><yellow>'Check'<color>, which means not putting in any additional chips. <color><yellow>BB Checks.<color>", hindi: "<color><yellow>Small Blind<color> ने कॉल किया। <color><yellow>Big Blind<color> के पास अब एक और विकल्प है, अतिरिक्त चिप्स ना लगाने का। अतः, Big Blind <color><yellow>'चेक'<color> करता है।" }, sound: { english: 'H1D9English', hindi: 'H1D9Hindi' } }, delay: { english: 2500, hindi: 2500 }, screenNo: 8 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 3000, hindi: 3000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 5.00 (by 5.00) \u003d\u003e TotalPot: 30.00` }, delay: { english: 2000, hindi: 2000 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_message', params: { text: { english: "Now the second stage, known as <color><yellow>'the Flop'<color> begins. Three cards are opened on the table.", hindi: "अब खेल का दूसरा चरण, जिसे <color><yellow>'फ्लॉप' (Flop)<color> कहते हैं, शुरू होता है। टेबल पर <color><yellow>तीन पत्ते<color> खुलते हैं।" }, sound: { english: 'H1D10English', hindi: 'H1D10Hindi' } }, delay: { english: 3000, hindi: 3000 }, screenNo: 9 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [JD, 9C, 2C]" }, delay: { english: 2000, hindi: 1000 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }] }, "dealerCardsRit": { }, highlights: ['JD'] }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_flop_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "KING" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "CLUBS", "value": "KING" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },

    // next round starts - flop
    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Look at the hand rankings, you have a pair of Jacks & also a <color><yellow>chance to make a Flush.<color>", hindi: "<color><yellow>'हैंड रैंकिंग'<color> को देखिये, आपके पास <color><yellow>गुलाम का एक (Pair)<color> है और साथ में <color><yellow>'फ्लश'<color> बनाने का भी मौका है।" }, sound: { english: 'H1D11English', hindi: 'H1D11Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 10 },
    { cmd: 'game.wait', params: {}, delay: { english: 2500, hindi: 2500 }, },
    { cmd: 'game.show_review_user_ranking', params: { }, delay: { english: 3500, hindi: 3500 } },
    { cmd: 'game.hide_review_user_ranking', params: { }, delay: { english: 500, hindi: 500 } },

    // show ranking modal here
    { cmd: 'game.hand_strength_meter', params: { show: true, timestamp: Date.now() }, delay: { english: 4000, hindi: 4000 } },
    { cmd: 'game.hand_strength_meter', params: { show: false, timestamp: Date.now() }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1500, hindi: 1500 }, },
    { cmd: 'game.show_message', params: { text: { english: "The two players before you <color><yellow>'Check'<color>, and <color><yellow>you 'Check' as well.<color>", hindi: "आपसे पहले दो खिलाड़ियों ने<color><yellow> 'चेक'<color> किया और आप भी <color><yellow>'चेक'<color> करते हैं।" }, sound: { english: 'H1D12English', hindi: 'H1D12Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 11 },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: { english: 0, hindi: 0 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: { english: 0, hindi: 0 } },

    // current user turn
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [20.00, 190.00], "7": null, actionButton: "Check" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 30.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Check", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Checks ` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 30.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Now the third stage, known as <color><yellow>'the Turn'<color> begins. One more card is opened on the table.", hindi: "अब तीसरा चरण, <color><yellow>'टर्न' (Turn)<color> शुरू होता है और टेबल पर एक और कार्ड खुलता है।" }, sound: { english: 'H1D13English', hindi: 'H1D13Hindi' } }, delay: { english: 3000, hindi: 3000 }, screenNo: 12 },
    { cmd: 'game.wait', params: {}, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [8H]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }] }, "dealerCardsRit": {}, highlights: ['JD'] }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.show_turn_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }, { "suit": "HEARTS", "value": "EIGHT" }], "handRank": "Pair", "handInfo": "Pair: Pair of JACK" } }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 4000, hindi: 3000 }, },

    // next round starts - turn
    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "Rahul makes a <color><yellow>Raise of 60 chips. Ankita folds.<color>", hindi: "राहुल <color><yellow>60 चिप्स के साथ 'Raise'<color> करता है और अंकिता <color><yellow>'फोल्ड'<color> करती है।" }, sound: { english: 'H1D14English', hindi: 'H1D14Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 13 },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Raise", "userChips": 130.00, "betAmout": 60, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Raise", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 90.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Raises To 60 (by 60) \u003d\u003e TotalPot: 90.00` }, delay: { english: 0, hindi: 1000 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 2000 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Folds ` }, delay: { english: 4000, hindi: 4000 } },

    // current user turn
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "You have the top pair, so <color><yellow>you Call.<color>", hindi: "आपके पास <color><yellow>टॉप (Pair)<color> है इसलिए <color><yellow>आप 'कॉल'<color> करते है।" }, sound: { english: 'H1D15English', hindi: 'H1D15Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 14 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [60], "5": [80, 190.00], "7": null, actionButton: "Call" }, "extraTurnTime": 20, "roundMaxBet": 60, "totalPot": 70.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 130.00, "betAmout": 60, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, "potAmountList": [30.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 60 (by 60) \u003d\u003e TotalPot: 150.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.tutorial_button_hide', params: { }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 1, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 2, "caption": "Inuse", "userChips": 130.00, "betAmout": 60, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Raise", "isPlaying": true }, { "seatId": 3, "caption": "Fold", "userChips": 190.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Fold", "isPlaying": false }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 150.00, "potAmountList": [150.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },

    // next round starts - river
    { cmd: 'game.show_message', params: { text: { english: "Now the fourth stage, known as <color><yellow>'the River'<color> begins. The last card is opened on the table.", hindi: "<color><yellow>अब चौथा<color> चरण जिसे <color><yellow>'रिवर' (River)<color> कहते हैं, शुरू होता है। टेबल पर आखिरी कार्ड खुलता है।" }, sound: { english: 'H1D16English', hindi: 'H1D16Hindi' } }, delay: { english: 2000, hindi: 3000 }, screenNo: 15 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [5C]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.highlight_hole_cards', params: { highlights: ["JC", "KC"] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "DIAMONDS", "value": "JACK" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "CLUBS", "value": "TWO" }], "TURN": [{ "suit": "HEARTS", "value": "EIGHT" }], "RIVER": [{ "suit": "CLUBS", "value": "FIVE" }] }, "dealerCardsRit": {}, highlights: ['9C', '2C', '5C'] }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.show_river_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }], "tableCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "DIAMONDS", "value": "KING" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "bestHandCards": [{ "suit": "HEARTS", "value": "QUEEN" }, { "suit": "CLUBS", "value": "FIVE" }, { "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "SEVEN" }, { "suit": "DIAMONDS", "value": "TEN" }], "handRank": "Flush", "handInfo": "Flush: Flush of 9 2 5 J and K" } }, delay: { english: 2500, hindi: 3500 } },

    // first user turn
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.show_message', params: { text: { english: "Rahul <color><yellow>“Checks”.<color>", hindi: "राहुल <color><yellow>'Check'<color> करता है।" }, sound: { english: 'H1D17English', hindi: 'H1D17Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 16 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: { english: 3500, hindi: 3500 } },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "You've made a Flush, so you can either <color><yellow>Raise or go 'All-in'<color>, which means putting all your chips in the middle.", hindi: "आपने एक <color><yellow>फ्लश<color> बनाया है, इसलिए आप या तो <color><yellow>Raise<color> कर सकते हैं या <color><yellow>'ऑल-इन'<color> कर सकते हैं, जिसका मतलब है कि अपने सभी चिप्स को बीच में रखना।" }, sound: { english: 'H1D18English', hindi: 'H1D18Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 17 },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "3": null, "5": [20.00, 130.00], "7": null, actionButton: "Raise" }, "extraTurnTime": 20, "roundMaxBet": 0, "totalPot": 150.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userActionRequired: true },
    { cmd: 'game.custom_gameplay', params: {}, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.wait', params: {}, delay: { english: 3500, hindi: 3500 }, },
    { cmd: 'game.show_message', params: { text: { english: "Congratulations! You've <color><yellow>won your first hand.<color> Let's try another one, shall we? ", hindi: "<color><yellow>मुबारक हो!<color> आप अपना <color><yellow>पहला 'हैंड'<color> जीत चुके हैं। आइये एक और <color><yellow>'हैंड'<color> खेला जाए। तो शुरू करें?" }, sound: { english: 'H1D22English', hindi: 'H1D22Hindi' } }, delay: { english: 3500, hindi: 3500 }, screenNo: 21 },
    { cmd: 'game.highlight_hole_cards', params: { highlights: [] }, delay: { english: 3000, hindi: 3000 } },

    // reset data here
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.user_seats', params: { userSeats: [{ seatId: 0, userId: 10552, avatarId: 32, username: tutorialUsersData.userName.currentUser, stake: 200.00, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 1, userId: 10554, avatarId: 2, username: tutorialUsersData.userName.firstUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], }, { seatId: 2, userId: 10555, avatarId: 28, username: tutorialUsersData.userName.secondUser, stake: 200, level: '', device: '', location: '', state: 'none', cards: [], },], }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_first_hand_ending_modal', params: { }, delay: { english: Number.MAX_VALUE, hindi: Number.MAX_VALUE }, userActionRequired: true },

    // SECOND HAND STARTS -
    { cmd: 'game.show_message', params: { text: { english: "Let's play one more time.", hindi: "चलिए एक बार और खेलते हैं।" }, sound: { english: 'H2D1English', hindi: 'H2D1Hindi' } }, delay: { english: 3500, hindi: 3500 }, screenNo: 22 },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": null, "isPlaying": false }, { "seatId": 1, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": null, "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 200.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": null, "isPlaying": false }], "isGameStarted": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "SB", "userChips": 195.00, "betAmout": 5.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "SB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 5.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "BB", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "BB", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 15.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.game_start', params: { "dealerSeatId": 2, "smallBlindSeatId": 2, "bigBlindSeatId": 0, "straddleSeatId": -1 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Dealer\n${tutorialUsersData.userName.secondUser} SB 5.00\n${tutorialUsersData.userName.currentUser} BB 10.00 \u003d\u003e TotalPot: 15.00` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} My Hole Cards 3C AS ` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hole_cards', params: { "holeCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "PREFLOP" }, delay: { english: 0, hindi: 0 } },

    // first user turn
    { cmd: 'game.show_message', params: { text: { english: "A new round of the <color><yellow>game begins.<color>", hindi: "खेल का एक नया <color><yellow>round<color> शुरू होता है।" }, sound: { english: 'H2D2English', hindi: 'H2D2Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 23 },
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 190.00, "betAmout": 10.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 25.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 25.00` }, delay: { english: 1000, hindi: 1000 } },

    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Ankita raises<color> the bet by 20.", hindi: "अंकिता 20 chips <color><yellow>'बेट'<color> करती है।" }, sound: { english: 'H2D3English', hindi: 'H2D3Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 24 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 180.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 40.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 20.00 (by 15.00) \u003d\u003e TotalPot: 40.00` }, delay: { english: 4000, hindi: 4000 } },

    // current user turn
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.show_message', params: { text: { english: "Our cards are not bad. Let’s <color><yellow>Call<color> the bet.(CALL).", hindi: "हमारे कार्ड खराब नहीं हैं। तो हम <color><yellow>कॉल(CALL)<color> करते है" }, sound: { english: 'H2D4English', hindi: 'H2D4Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 25 },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [10.00], "5": [30.00, 240.00], "7": null, actionButton: "Call" }, "extraTurnTime": 8, "roundMaxBet": 20.00, "totalPot": 40.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Call", "userChips": 180.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 50.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 50.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 180.00, "betAmout": 20.00, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, "potAmountList": [], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 10.00 (by 10.00) \u003d\u003e TotalPot: 60.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 60.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_message', params: { text: { english: "New community cards have been dealt. <color><yellow>Ankita raises once again.<color>", hindi: "नये <color><yellow>community<color> कार्ड बाँटे गए है। अंकिता फिर से <color><yellow>Raise<color> करती है।" }, sound: { english: 'H2D5English', hindi: 'H2D5Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 26 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "FLOP [9C, QH, 2S]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }] }, "dealerCardsRit": {} }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.show_flop_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.hand_strength', params: { "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }], "tableCards": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "bestHandCards": [{ "suit": "CLUBS", "value": "THREE" }, { "suit": "SPADES", "value": "ACE" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "handRank": "HighCard", "handInfo": "High Card: A high" } }, delay: { english: 0, hindi: 0 } },

    // next round turn
    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 160.00, "betAmout": 20, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 80.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 20 (by 20) \u003d\u003e TotalPot: 80.00` }, delay: { english: 5500, hindi: 5500 } },

    // current user turn
    { cmd: 'game.show_message', params: { text: { english: "This time <color><yellow>we have a weak hand.<color> It would be <color><yellow>wiser to fold (Fold).<color>", hindi: "इस बार हमारे पास कमजोर हैंड है। यहाँ <color><yellow>Fold<color> करना ही उचित होगा।" }, sound: { english: 'H2D6English', hindi: 'H2D6Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 27 },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.hand_strength_meter', params: { show: true }, delay: { english: 4000, hindi: 4000 } },
    { cmd: 'game.hand_strength_meter', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 100, hindi: 100 } },
    { cmd: 'game.user_turn', params: { "userTurnOptions": { "4": [20], "5": [40, 180.00], "7": null, actionButton: "Fold" }, "extraTurnTime": 8, "roundMaxBet": 20, "totalPot": 80.00, "whoseTurn": tutorialUsersData.userName.currentUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Turn (20 secs)` }, delay: { english: 20000, hindi: 20000 }, userActionRequired: true },
    { cmd: 'game.seat', params: { "seatId": 0, "caption": "Fold", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.currentUser} Folds ` }, delay: { english: 500, hindi: 500 } },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 500, hindi: 500 } },
    { cmd: 'game.show_message', params: { text: { english: 'Your <color><yellow>opponent decides to call<color> in response.', hindi: "Rahul <color><yellow>कॉल (CALL)<color> करने का निर्णय लेते हैं।" }, sound: { english: 'H2D7English', hindi: 'H2D7Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 28 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 160.00, "betAmout": 20, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 100.00, "potAmountList": [60.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 20 (by 20) \u003d\u003e TotalPot: 100.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 100.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 3500, hindi: 3500 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "TURN [KD]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_message', params: { text: { english: "Another <color><yellow>community<color> card is dealt (the Turn)", hindi: "<color><yellow>एक और community<color> कार्ड(Turn) बाँटा जाता है।" }, sound: { english: 'H2D8English', hindi: 'H2D8Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 29 },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "TURN": [{ "suit": "DIAMONDS", "value": "KING" }] }, "dealerCardsRit": {} }, delay: { english: 2500, hindi: 2500 } },
    { cmd: 'game.show_turn_placeholder', params: {}, delay: { english: 1000, hindi: 1000 }, },

    // next round flop
    // second user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.show_message', params: { text: { english: "<color><yellow>Ankita raises<color> the bet again by 20.", hindi: "अंकिता फिर 20 chips <color><yellow>बैट(bet)<color> करती है।" }, sound: { english: 'H2D9English', hindi: 'H2D9Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 30 },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Raise", "userChips": 130.00, "betAmout": 30, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Raise", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 130.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Raises To 30 (by 30) \u003d\u003e TotalPot: 130.00` }, delay: { english: 2000, hindi: 2000 } },

    // first user turn
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 3000, hindi: 3000 } },
    { cmd: 'game.show_message', params: { text: { english: "Rahul decides to <color><yellow>Call.<color>", hindi: "राहुल <color><yellow>कॉल(CALL)<color> करने का निर्णय लेता है" }, sound: { english: 'H2D10English', hindi: 'H2D10Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 31 },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Call", "userChips": 130.00, "betAmout": 30, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Call", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [100.00], "potAmountListRit": null, "isRoundEnd": false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Calls 30 (by 30) \u003d\u003e TotalPot: 160.00` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [160.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.wait', params: {}, delay: { english: 1000, hindi: 1000 }, },

    { cmd: 'game.show_message', params: { text: { english: "The <color><yellow>fifth card (the River)<color> also opens.", hindi: "5वा <color><yellow>कार्ड(River)<color> भी खुलता है।" }, sound: { english: 'H2D11English', hindi: 'H2D11Hindi' } }, delay: { english: 2000, hindi: 2000 }, screenNo: 32 },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": "RIVER [9H]" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_cards', params: { "dealerCards": { "FLOP": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "SPADES", "value": "TWO" }], "TURN": [{ "suit": "DIAMONDS", "value": "KING" }], "RIVER": [{ "suit": "HEARTS", "value": "NINE" }] }, "dealerCardsRit": {} }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.show_river_placeholder', params: {}, delay: { english: 0, hindi: 0 }, },

    // next round river
    // second user turns
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.secondUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Turn (20 secs)` }, delay: { english: 2000, hindi: 2000 } },
    { cmd: 'game.show_message', params: { text: { english: "Both players decides to <color><yellow>Check.<color>", hindi: "दोनों खिलाड़ी <color><yellow>Check<color> करने का निर्णय लेते हैं।" }, sound: { english: 'H2D12English', hindi: 'H2D12Hindi' } }, delay: { english: 0, hindi: 0 }, screenNo: 33 },
    { cmd: 'game.wait', params: {}, delay: { english: 500, hindi: 500 }, },
    { cmd: 'game.seat', params: { "seatId": 2, "caption": "Check", "userChips": 140.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Checks ` }, delay: { english: 1000, hindi: 1000 } },

    // first user turns
    { cmd: 'game.user_turn', params: { "whoseTurn": tutorialUsersData.userName.firstUser, "turnTime": { english: 20, hindi: 20 }, "timerName": "playerHandTimer" }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Turn (20 secs)` }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seat', params: { "seatId": 1, "caption": "Check", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Checks ` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.potInfo', params: { "totalPotAmount": 160.00, "potAmountList": [160.00], "potAmountListRit": null, "isRoundEnd": true }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.firstUser} Mucks ` }, delay: { english: 1000, hindi: 1000 } },

    { cmd: 'game.show_message', params: { text: { english: "It's good that we folded because <color><yellow>we would have lost.<color> Ankita made a straight even Rahul had a <color><yellow>Three of a kind<color>", hindi: "यहां हमारा सही वक्त पर <color><yellow>Fold<color> कर देने का निर्णय सही रहा क्योंकि अंकिता ने <color><yellow>Straight<color> बना ली थी और राहुल के पास भी <color><yellow>Three of a kind<color> था।" }, sound: { english: 'H2D13English', hindi: 'H2D13Hindi' } }, delay: { english: 500, hindi: 500 }, screenNo: 34 },

    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 1, "caption": "Fold", "userChips": 180.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }], "isGameStarted": true }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.show_hole_cards', params: { "userCardListMap": { "2": [{ "suit": "HEARTS", "value": "TWO" }, { "suit": "DIAMONDS", "value": "TWO" }], "3": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }] } }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `${tutorialUsersData.userName.secondUser} Show Cards  [6H, 11H]` }, delay: { english: 4000, hindi: 4000 } },
    { cmd: 'game.winnerInfo', params: { "rit": false, "winnerDataList": [{ "potId": 0, "potAmount": 160.00, "potAmountAfterRake": 160.00, "winnerDetails": { "winnerList": [{ "playerName": tutorialUsersData.userName.secondUser, "userBestHand": { "userCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }], "tableCards": [{ "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "HEARTS", "value": "NINE" }], "bestHandCards": [{ "suit": "CLUBS", "value": "JACK" }, { "suit": "CLUBS", "value": "TEN" }, { "suit": "CLUBS", "value": "NINE" }, { "suit": "HEARTS", "value": "QUEEN" }, { "suit": "HEARTS", "value": "NINE" }], "handRank": "Straight", "handInfo": "Straight" }, "index": 1, "winAmountFromPot": 160.00, "actualWinAmount": 90 }], "kickerCards": [], "winnersHandInfo": "Straight" } }] }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.dealer_chat', params: { "dealerMessage": `Winner-Info: ${tutorialUsersData.userName.secondUser} Actual: 90 From Pot: 160.00 with Flush: 11 high` }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.hide_placeholders', params: {}, delay: { english: 0, hindi: 0 }, },
    { cmd: 'game.toggle_pause_gameplay_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.toggle_next_button', params: { show: false }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.cumulativeWinnerInfo', params: { "cumulativePotAmount": 160.00, "cumulativePotAmountWithoutRake": 160.00, "winnersData": [{ "userName": tutorialUsersData.userName.secondUser, "seatId": 2, "cumulativeProfitLoss": 90 }] }, delay: { english: 1000, hindi: 1000 } },
    { cmd: 'game.seatInfo', params: { "seatResponseDataList": [{ "seatId": 3, "caption": "Inuse", "userChips": 290, "betAmout": 0, "userName": tutorialUsersData.userName.secondUser, "lastAction": "Check", "isPlaying": true }, { "seatId": 1, "caption": "Fold", "userChips": 230.00, "betAmout": 0, "userName": tutorialUsersData.userName.currentUser, "lastAction": "Fold", "isPlaying": false }, { "seatId": 2, "caption": "Inuse", "userChips": 130.00, "betAmout": 0, "userName": tutorialUsersData.userName.firstUser, "lastAction": "Check", "isPlaying": true }], "isGameStarted": true }, delay: { english: 1500, hindi: 1500 } },
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 1500, hindi: 1500 } },
  ],
  resetGamePlay: [
    { cmd: 'game.quit_table', params: { "isSuccess": true, "code": 4, "respId": null }, delay: { english: 0, hindi: 0 } },
    { cmd: 'zoomlobby.quit_game', params: { "uniquePlayerId": 100, "reasonCode": 3 }, delay: { english: 0, hindi: 0 } },
    { cmd: 'game.reset_data', params: { timestamp: new Date() }, delay: { english: 1200, hindi: 1200 } },
  ]
}
