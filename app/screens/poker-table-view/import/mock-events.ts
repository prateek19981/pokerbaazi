export const mockEvents = [{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 7,
        "betAmount": 34.71,
        "userName": "bang555",
        "caption": null,
        "avatarId": 1,
        "playerId": 1292007,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 15.53,
        "userName": "dk1db",
        "caption": null,
        "avatarId": 1,
        "playerId": 1337476,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 32.18,
        "userName": "subham0326",
        "caption": null,
        "avatarId": 1,
        "playerId": 1556925,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 56.7,
        "userName": "rahulmaurya2003",
        "caption": null,
        "avatarId": 25,
        "playerId": 1147486,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 142.11,
        "userName": "sunilmeena55",
        "caption": null,
        "avatarId": 18,
        "playerId": 702387,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599746602101
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 7,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599746764476
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 5,
    "smallBlindSeatId": 7,
    "bigBlindSeatId": 0,
    "eventType": "gameInitData",
    "timestamp": 1599746602173
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      7,
      0,
      1,
      3,
      5
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599746602174
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599746602175
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 7,
      "amount": 1
    },
    "1": {
      "seatId": 0,
      "amount": 2
    },
    "eventType": "tableChips",
    "timestamp": 1599746602175
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746604286
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 5,
    "eventType": "totalPotInfo",
    "timestamp": 1599746606267
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 30.18,
      "betAmount": 2,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746606268
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746606268
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746606268
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746606268
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746608110
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746608110
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746608111
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746609113
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 7,
    "eventType": "totalPotInfo",
    "timestamp": 1599746609648
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 140.11,
      "betAmount": 2,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746609648
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746609649
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746609649
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746609649
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746611287
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 8,
    "eventType": "totalPotInfo",
    "timestamp": 1599746612513
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 33.71,
      "betAmount": 2,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746612514
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746612514
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746612514
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746612514
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746614356
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746614356
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746614356
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746614359
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 8,
    "potAmountList": [
      8
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746614360
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "7D",
      "9S",
      "QH"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746614361
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746615433
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746620212
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746620212
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746620213
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746621835
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746622139
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746622140
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746622140
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746623880
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746623880
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746623880
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746623942
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746626134
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746627464
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746627464
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746627464
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746629171
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 8,
    "potAmountList": [
      8
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746629172
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "7D",
      "9S",
      "QH",
      "KD"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746629175
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746630275
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746632921
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746632922
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746632922
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746634530
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746635349
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746635349
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746635349
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746636689
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746636895
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746636895
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746636895
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746638814
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746639882
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746639883
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746639883
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746641873
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 8,
    "potAmountList": [
      8
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746641873
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "7D",
      "9S",
      "QH",
      "KD",
      "9D"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746641877
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746642971
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746647827
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746647827
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746647827
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746648251
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746648251
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746648251
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746649347
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746650178
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746650178
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746650178
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746651448
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746652043
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746652043
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746652044
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746653679
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 1,
      "amount": 37.71
    },
    "eventType": "winnerBalance",
    "timestamp": 1599746653679
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 1,
        "amount": 5.53,
        "winnerHandInfo": "One pair",
        "userCards": [
          "10S",
          "5S"
        ],
        "bestHandCards": [
          "9S",
          "QH",
          "KD",
          "9D"
        ]
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599746653679
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "0": {
      "seatId": 7,
      "cards": [
        "2S",
        "8S"
      ]
    },
    "eventType": "autoMuckCards",
    "timestamp": 1599746653706
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599746659368
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 0,
        "betAmount": 14.53,
        "userName": "dk1db",
        "caption": null,
        "avatarId": 1,
        "playerId": 1337476,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 35.71,
        "userName": "subham0326",
        "caption": null,
        "avatarId": 1,
        "playerId": 1556925,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 56.7,
        "userName": "rahulmaurya2003",
        "caption": null,
        "avatarId": 25,
        "playerId": 1147486,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 140.11,
        "userName": "sunilmeena55",
        "caption": null,
        "avatarId": 18,
        "playerId": 702387,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 33.71,
        "userName": "bang555",
        "caption": null,
        "avatarId": 1,
        "playerId": 1292007,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599746660427
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 7,
    "smallBlindSeatId": 0,
    "bigBlindSeatId": 1,
    "eventType": "gameInitData",
    "timestamp": 1599746660491
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      3,
      5,
      7
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599746660491
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599746660495
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 0,
      "amount": 1
    },
    "1": {
      "seatId": 1,
      "amount": 2
    },
    "eventType": "tableChips",
    "timestamp": 1599746660495
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746662691
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746662856
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746662856
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746662856
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 5,
    "eventType": "totalPotInfo",
    "timestamp": 1599746664700
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 138.11,
      "betAmount": 2,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746664701
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746664701
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746664701
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746664701
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746664739
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746665966
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746665966
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746665966
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746666843
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 6,
    "eventType": "totalPotInfo",
    "timestamp": 1599746667200
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Call",
      "userChips": 13.53,
      "betAmount": 2,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746667200
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746667200
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746667200
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746667201
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746669009
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746669457
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746669457
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746669457
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746669986
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 6,
    "potAmountList": [
      6
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746669988
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "8D",
      "QD",
      "9C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746669988
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746671092
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746673959
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746673959
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746673959
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746675388
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746676108
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746676108
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746676108
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746677420
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746677420
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746677420
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746677425
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746678574
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 6,
    "potAmountList": [
      6
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746678574
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "8D",
      "QD",
      "9C",
      "6H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746678578
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746679587
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 8,
    "eventType": "totalPotInfo",
    "timestamp": 1599746684604
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Raise",
      "userChips": 11.53,
      "betAmount": 2,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746684604
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746684604
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746684604
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746684604
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746685934
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 10,
    "eventType": "totalPotInfo",
    "timestamp": 1599746686476
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 33.71,
      "betAmount": 2,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746686476
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746686476
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746686476
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746686477
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 12,
    "eventType": "totalPotInfo",
    "timestamp": 1599746688085
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 136.11,
      "betAmount": 2,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746688085
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746688085
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746688085
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746688085
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746688099
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746689041
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 12,
    "potAmountList": [
      12
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746689042
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "8D",
      "QD",
      "9C",
      "6H",
      "8C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746689043
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746690145
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746694087
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746694087
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746694087
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746696732
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746696733
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746696733
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746696734
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746698840
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746698840
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746698840
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746698842
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746701093
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 5,
      "amount": 141.76
    },
    "1": {
      "seatId": 1,
      "amount": 39.36
    },
    "eventType": "winnerBalance",
    "timestamp": 1599746701094
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 5,
        "amount": 1.65,
        "winnerHandInfo": "One pair",
        "userCards": [
          "KD",
          "JC"
        ],
        "bestHandCards": [
          "8D",
          "QD",
          "8|diamondC",
          "QD",
          "8C"
        ]
      },
      {
        "seatId": 1,
        "amount": 1.65,
        "winnerHandInfo": "One pair",
        "userCards": [
          "KH",
          "JH"
        ],
        "bestHandCards": [
          "8D",
          "QD",
          "8|diamondC",
          "QD",
          "8C"
        ]
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599746701094
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "0": {
      "seatId": 0,
      "cards": [
        "KC",
        "7H"
      ]
    },
    "eventType": "autoMuckCards",
    "timestamp": 1599746701137
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599746706826
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 1,
        "betAmount": 38.36,
        "userName": "subham0326",
        "caption": null,
        "avatarId": 1,
        "playerId": 1556925,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 54.7,
        "userName": "rahulmaurya2003",
        "caption": null,
        "avatarId": 25,
        "playerId": 1147486,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 141.76,
        "userName": "sunilmeena55",
        "caption": null,
        "avatarId": 18,
        "playerId": 702387,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 33.71,
        "userName": "bang555",
        "caption": null,
        "avatarId": 1,
        "playerId": 1292007,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 20,
        "userName": "dk1db",
        "caption": null,
        "avatarId": 1,
        "playerId": 1337476,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599746708045
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 0,
    "smallBlindSeatId": 1,
    "bigBlindSeatId": 3,
    "eventType": "gameInitData",
    "timestamp": 1599746708186
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      1,
      3,
      5,
      7,
      0
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599746708186
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599746708187
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 1,
      "amount": 1
    },
    "1": {
      "seatId": 3,
      "amount": 2
    },
    "eventType": "tableChips",
    "timestamp": 1599746708187
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599746708680
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746710037
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 5,
    "eventType": "totalPotInfo",
    "timestamp": 1599746710052
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 139.76,
      "betAmount": 2,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746710052
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746710052
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746710052
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746710053
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746712147
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 7,
    "eventType": "totalPotInfo",
    "timestamp": 1599746712814
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 31.71,
      "betAmount": 2,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746712815
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746712815
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746712815
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746712815
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 6,
    "caption": "BB",
    "userChips": null,
    "betAmount": 198,
    "userName": "Praveendesa",
    "playerId": 410692,
    "avatarId": 9,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599746713174
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746713194
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746713194
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746713194
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746714264
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 8,
    "eventType": "totalPotInfo",
    "timestamp": 1599746715057
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 37.36,
      "betAmount": 2,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746715057
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746715057
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746715057
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746715057
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746716451
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 10,
    "eventType": "totalPotInfo",
    "timestamp": 1599746724909
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 52.7,
      "betAmount": 4,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746724909
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746724909
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746724909
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 4,
    "eventType": "betChips",
    "timestamp": 1599746724909
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 12,
    "eventType": "totalPotInfo",
    "timestamp": 1599746726690
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 137.76,
      "betAmount": 4,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746726690
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746726690
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746726690
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 4,
    "eventType": "betChips",
    "timestamp": 1599746726690
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746726776
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746728943
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 14,
    "eventType": "totalPotInfo",
    "timestamp": 1599746729922
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 29.71,
      "betAmount": 4,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746729922
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746729922
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746729922
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 4,
    "eventType": "betChips",
    "timestamp": 1599746729922
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746733142
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 16,
    "eventType": "totalPotInfo",
    "timestamp": 1599746733206
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 35.36,
      "betAmount": 4,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746733206
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746733206
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746733206
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 4,
    "eventType": "betChips",
    "timestamp": 1599746733207
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746734122
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 16,
    "potAmountList": [
      16
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746734124
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "7H",
      "5S",
      "10C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746734124
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746735292
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746737954
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746737954
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746737954
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746739798
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 24,
    "eventType": "totalPotInfo",
    "timestamp": 1599746740982
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 44.7,
      "betAmount": 8,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746740982
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746740982
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746740982
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 8,
    "eventType": "betChips",
    "timestamp": 1599746740983
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746743974
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746749611
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746752495
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746752496
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746752496
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746754339
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 4,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599746756986
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 32,
    "eventType": "totalPotInfo",
    "timestamp": 1599746758844
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 21.71,
      "betAmount": 8,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746758845
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746758845
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746758845
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 8,
    "eventType": "betChips",
    "timestamp": 1599746758845
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "subham0326"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746759663
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746759663
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746759663
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746759664
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 32,
    "potAmountList": [
      32
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746759665
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "7H",
      "5S",
      "10C",
      "9C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746759665
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746760791
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 4,
    "caption": "BB",
    "userChips": null,
    "betAmount": 24,
    "userName": "Jigmee23",
    "playerId": 1548246,
    "avatarId": 1,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599746763382
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 48,
    "eventType": "totalPotInfo",
    "timestamp": 1599746763990
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 28.7,
      "betAmount": 16,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746763991
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746763991
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746763991
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 16,
    "eventType": "betChips",
    "timestamp": 1599746763991
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 1,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599746764476
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 4,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746764885
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746767107
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746769602
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746769602
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746769602
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 1,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599746771264
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 4,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746771304
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746771477
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 3,
      "amount": 74.82
    },
    "eventType": "winnerBalance",
    "timestamp": 1599746771477
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 3,
        "amount": 18.12,
        "userCards": [
          "CB",
          "CB"
        ],
        "bestHandCards": null
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599746771478
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "eventType": "autoMuckCards",
    "timestamp": 1599746771492
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599746776253
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 1,
    "caption": "BB",
    "userChips": null,
    "betAmount": 32,
    "userName": "rahulgarain",
    "playerId": 1171141,
    "avatarId": 1,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599746777255
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 5,
        "betAmount": 136.76,
        "userName": "sunilmeena55",
        "caption": null,
        "avatarId": 18,
        "playerId": 702387,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 196,
        "userName": "Praveendesa",
        "caption": null,
        "avatarId": 9,
        "playerId": 410692,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 21.71,
        "userName": "bang555",
        "caption": null,
        "avatarId": 1,
        "playerId": 1292007,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 20,
        "userName": "dk1db",
        "caption": null,
        "avatarId": 1,
        "playerId": 1337476,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 74.82,
        "userName": "rahulmaurya2003",
        "caption": null,
        "avatarId": 25,
        "playerId": 1147486,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 24,
        "userName": "Jigmee23",
        "caption": null,
        "avatarId": 1,
        "playerId": 1548246,
        "level": "SOLDIER",
        "cards": null
      },
      {
        "seatId": 1,
        "betAmount": 32,
        "userName": "rahulgarain",
        "caption": "waitingForBB",
        "avatarId": 1,
        "playerId": 1171141,
        "level": "SOLDIER",
        "cards": null
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599746777270
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 3,
    "smallBlindSeatId": 5,
    "bigBlindSeatId": 6,
    "eventType": "gameInitData",
    "timestamp": 1599746777366
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      5,
      6,
      7,
      0,
      3
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599746777367
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599746777369
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 5,
      "amount": 1
    },
    "1": {
      "seatId": 6,
      "amount": 2
    },
    "eventType": "tableChips",
    "timestamp": 1599746777369
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 1,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746778610
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746779529
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 2,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599746779674
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "bang555"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746780453
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746780453
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746780453
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746781612
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "dk1db"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746781994
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746781995
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746781995
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 2,
    "caption": "BB",
    "userChips": null,
    "betAmount": 20,
    "userName": "dgdg",
    "playerId": 496812,
    "avatarId": 1,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599746782048
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 2,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746783215
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746783729
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 5,
    "eventType": "totalPotInfo",
    "timestamp": 1599746785348
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 72.82,
      "betAmount": 2,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746785348
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746785348
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746785349
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746785349
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746787955
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 6,
    "eventType": "totalPotInfo",
    "timestamp": 1599746788086
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 135.76,
      "betAmount": 2,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746788087
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746788087
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746788087
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746788087
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746790010
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746790010
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746790010
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746790063
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746791091
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 6,
    "potAmountList": [
      6
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746791093
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "AS",
      "JH",
      "2H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746791093
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746792227
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746793936
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746793936
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746793936
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746796425
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 8,
    "eventType": "totalPotInfo",
    "timestamp": 1599746797193
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Raise",
      "userChips": 194,
      "betAmount": 2,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746797193
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746797193
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746797193
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 6,
    "betAmount": 2,
    "eventType": "betChips",
    "timestamp": 1599746797194
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746798602
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 16,
    "eventType": "totalPotInfo",
    "timestamp": 1599746800217
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 64.82,
      "betAmount": 8,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746800218
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746800218
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746800218
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 8,
    "eventType": "betChips",
    "timestamp": 1599746800218
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746804309
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "sunilmeena55"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746804373
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746804373
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746804373
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746806460
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 2,
    "eventType": "playerStateChange",
    "timestamp": 1599746814961
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 0,
    "eventType": "playerStateChange",
    "timestamp": 1599746820798
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 12,
    "timerName": "TurnTime",
    "time": 12,
    "eventType": "showSpinner",
    "timestamp": 1599746823928
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599746826628
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Call",
      "userChips": 188,
      "betAmount": 8,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746826629
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746826629
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746826629
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 6,
    "betAmount": 8,
    "eventType": "betChips",
    "timestamp": 1599746826629
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746827076
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 22,
    "potAmountList": [
      22
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746827077
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "AS",
      "JH",
      "2H",
      "AC"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746827078
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746828177
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746834313
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746834314
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746834314
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746835542
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 33,
    "eventType": "totalPotInfo",
    "timestamp": 1599746838102
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 53.82,
      "betAmount": 11,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746838102
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746838102
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746838102
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 11,
    "eventType": "betChips",
    "timestamp": 1599746838102
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746839740
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 44,
    "eventType": "totalPotInfo",
    "timestamp": 1599746842248
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Call",
      "userChips": 177,
      "betAmount": 11,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746842249
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746842249
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746842249
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 6,
    "betAmount": 11,
    "eventType": "betChips",
    "timestamp": 1599746842249
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746842915
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 44,
    "potAmountList": [
      44
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599746842915
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "AS",
      "JH",
      "2H",
      "AC",
      "5H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599746842916
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746844215
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Praveendesa"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746846910
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746846910
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746846910
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746848547
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 66,
    "eventType": "totalPotInfo",
    "timestamp": 1599746858698
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 31.82,
      "betAmount": 22,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746858698
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746858699
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746858699
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 22,
    "eventType": "betChips",
    "timestamp": 1599746858699
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746859849
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599746864104
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 274.82,
    "eventType": "totalPotInfo",
    "timestamp": 1599746868549
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 0,
      "betAmount": 53.82,
      "userName": "rahulmaurya2003"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599746868550
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599746868550
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599746868550
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 53.82,
    "eventType": "betChips",
    "timestamp": 1599746868550
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 2,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746870128
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 1,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746870426
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 4,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599746870427
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599746870613
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 3,
      "amount": 142.7
    },
    "eventType": "winnerBalance",
    "timestamp": 1599746870614
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 3,
        "amount": 68.7,
        "winnerHandInfo": "Full house",
        "userCards": [
          "2D",
          "AD"
        ],
        "bestHandCards": [
          "AS",
          "2H",
          "AC"
        ]
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599746870615
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "0": {
      "seatId": 6,
      "cards": [
        "6H",
        "AH"
      ]
    },
    "eventType": "autoMuckCards",
    "timestamp": 1599746870637
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599746876349
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 6,
        "betAmount": 122.18,
        "userName": "Praveendesa",
        "caption": null,
        "avatarId": 9,
        "playerId": 410692,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 19.71,
        "userName": "bang555",
        "caption": null,
        "avatarId": 1,
        "playerId": 1292007,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 20,
        "userName": "dk1db",
        "caption": null,
        "avatarId": 1,
        "playerId": 1337476,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 30,
        "userName": "rahulgarain",
        "caption": null,
        "avatarId": 1,
        "playerId": 1171141,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 2,
        "betAmount": 18,
        "userName": "dgdg",
        "caption": null,
        "avatarId": 1,
        "playerId": 496812,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 142.7,
        "userName": "rahulmaurya2003",
        "caption": null,
        "avatarId": 25,
        "playerId": 1147486,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 22,
        "userName": "Jigmee23",
        "caption": null,
        "avatarId": 1,
        "playerId": 1548246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 135.76,
        "userName": "sunilmeena55",
        "caption": null,
        "avatarId": 18,
        "playerId": 702387,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599746877414
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 5,
    "smallBlindSeatId": 6,
    "bigBlindSeatId": 7,
    "eventType": "gameInitData",
    "timestamp": 1599746877531
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      6,
      7,
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599746877531
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599746877532
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 6,
      "amount": 1
    },
    "1": {
      "seatId": 7,
      "amount": 2
    },
    "eventType": "tableChips",
    "timestamp": 1599746877532
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 42,
    "eventType": "totalPotInfo",
    "timestamp": 1599831156550
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Raise",
      "userChips": 131.88,
      "betAmount": 20,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831156550
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831156550
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831156550
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831156550
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831157224
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831166344
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831167548
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831167549
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831167549
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831168323
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831183171
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831183172
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831183172
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831183406
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831185218
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831185219
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831185219
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831185429
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831185430
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831185430
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831185445
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831187266
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831187268
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831187268
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831187466
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831187468
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831187468
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831187519
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 0,
      "amount": 380.28
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831187521
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 0,
        "profit": 42,
        "totalWinAmount": "62.00",
        "userCards": [
          "CB",
          "CB"
        ],
        "bestHandCards": null
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831187521
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "eventType": "autoMuckCards",
    "timestamp": 1599831187531
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 0,
    "eventType": "playerStateChange",
    "timestamp": 1599831188289
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831192288
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 2,
        "betAmount": 382.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 188.53,
        "userName": "piyushchandra",
        "caption": null,
        "avatarId": 19,
        "playerId": 199006,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 194.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 468.61,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 131.88,
        "userName": "pritam2525",
        "caption": null,
        "avatarId": 5,
        "playerId": 638084,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 380.28,
        "userName": "gautam1990",
        "caption": null,
        "avatarId": 3,
        "playerId": 1059725,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 251.76,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 100,
        "userName": "SIYARAM1234",
        "caption": "waitingForBB",
        "avatarId": 18,
        "playerId": 1557591,
        "level": "SOLDIER",
        "cards": null
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831193261
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 1,
    "smallBlindSeatId": 2,
    "bigBlindSeatId": 3,
    "eventType": "gameInitData",
    "timestamp": 1599831193320
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      7
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831193320
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831193323
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 2,
      "amount": 2
    },
    "1": {
      "seatId": 3,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831193323
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831194374
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 12,
    "eventType": "totalPotInfo",
    "timestamp": 1599831196795
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Call",
      "userChips": 189.67,
      "betAmount": 5,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831196795
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831196796
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831196796
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831196796
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831197507
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 0,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831207132
  }
},
{
  "event": "showChatMessage",
  "params": {
    "userName": "Kavishwer",
    "message": "Bhosdika Spartan",
    "chatBubble": true,
    "avatarNumber": 11,
    "eventType": "showChatMessage",
    "timestamp": 1599831207970
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 17,
    "eventType": "totalPotInfo",
    "timestamp": 1599831208236
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 463.61,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831208236
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831208237
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831208237
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831208237
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831208475
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599831209681
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 126.88,
      "betAmount": 5,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831209681
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831209681
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831209681
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831209681
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831210614
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 27,
    "eventType": "totalPotInfo",
    "timestamp": 1599831214198
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 246.76,
      "betAmount": 5,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831214198
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831214199
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831214199
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831214199
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831214548
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831214550
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831214550
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831214551
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831214551
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831214551
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831214556
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 27,
    "potAmountList": [
      27
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831214558
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "3H",
      "8D"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831214558
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831214575
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831218395
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831218395
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831218396
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831218638
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 0,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599831228303
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 47,
    "eventType": "totalPotInfo",
    "timestamp": 1599831228641
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Raise",
      "userChips": 169.67,
      "betAmount": 20,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831228641
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831228641
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831228641
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831228642
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831228673
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831232128
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831232130
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831232130
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831232732
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831232733
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831232733
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831232735
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831232736
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831232736
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831232737
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 0,
    "caption": "BB",
    "userChips": null,
    "betAmount": 336,
    "userName": "psycho13",
    "playerId": 1157972,
    "avatarId": 3,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599831234677
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 0,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831235701
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 67,
    "eventType": "totalPotInfo",
    "timestamp": 1599831236706
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 168.53,
      "betAmount": 20,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831236706
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831236706
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831236706
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831236706
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831236772
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 67,
    "potAmountList": [
      67
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831236773
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "3H",
      "8D",
      "6C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831236773
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831236791
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831241129
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831241129
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831241129
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831241846
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831243586
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831243586
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831243586
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831243894
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 67,
    "potAmountList": [
      67
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831243894
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "3H",
      "8D",
      "6C",
      "10H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831243895
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831243918
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 87,
    "eventType": "totalPotInfo",
    "timestamp": 1599831250401
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 148.53,
      "betAmount": 20,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831250401
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831250401
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831250401
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831250401
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831250960
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 127,
    "eventType": "totalPotInfo",
    "timestamp": 1599831255910
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Raise",
      "userChips": 129.67,
      "betAmount": 40,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831255911
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831255911
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831255911
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 40,
    "eventType": "betChips",
    "timestamp": 1599831255911
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831255997
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 147,
    "eventType": "totalPotInfo",
    "timestamp": 1599831258173
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 128.53,
      "betAmount": 40,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831258173
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831258174
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831258174
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 40,
    "eventType": "betChips",
    "timestamp": 1599831258174
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831259128
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 3,
      "amount": 266.86
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831259129
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 3,
        "profit": 73.33,
        "totalWinAmount": "138.33",
        "winnerHandInfo": "Three of a kind",
        "userCards": [
          "3D",
          "2H"
        ],
        "bestHandCards": [
          "3S",
          "3H",
          "8D",
          "10H"
        ]
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831259129
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "0": {
      "seatId": 4,
      "cards": [
        "8C",
        "10D"
      ]
    },
    "eventType": "autoMuckCards",
    "timestamp": 1599831259146
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 0,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831259773
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831264886
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 3,
        "betAmount": 264.86,
        "userName": "piyushchandra",
        "caption": null,
        "avatarId": 19,
        "playerId": 199006,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 124.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 463.61,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 126.88,
        "userName": "pritam2525",
        "caption": null,
        "avatarId": 5,
        "playerId": 638084,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 331,
        "userName": "psycho13",
        "caption": null,
        "avatarId": 3,
        "playerId": 1157972,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 246.76,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 2,
        "betAmount": 382.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 100,
        "userName": "SIYARAM1234",
        "caption": "waitingForBB",
        "avatarId": 18,
        "playerId": 1557591,
        "level": "SOLDIER",
        "cards": null
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831265912
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 2,
    "smallBlindSeatId": 3,
    "bigBlindSeatId": 4,
    "eventType": "gameInitData",
    "timestamp": 1599831265973
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      7
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831265973
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831265973
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 3,
      "amount": 2
    },
    "1": {
      "seatId": 4,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831265973
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831267036
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 17,
    "eventType": "totalPotInfo",
    "timestamp": 1599831269508
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 458.61,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831269508
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831269508
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831269508
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831269508
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831270085
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599831276579
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 121.88,
      "betAmount": 5,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831276580
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831276580
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831276580
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831276580
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831277072
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831277073
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831277073
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831277074
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 27,
    "eventType": "totalPotInfo",
    "timestamp": 1599831279228
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 241.76,
      "betAmount": 5,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831279228
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831279229
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831279229
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831279229
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831280144
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 32,
    "eventType": "totalPotInfo",
    "timestamp": 1599831281542
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Call",
      "userChips": 377.63,
      "betAmount": 5,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831281542
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831281542
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831281542
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 2,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831281542
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831282150
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 35,
    "eventType": "totalPotInfo",
    "timestamp": 1599831283153
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 261.86,
      "betAmount": 5,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831283154
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831283154
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831283154
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831283154
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831284184
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831289491
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831289491
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831289491
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831290282
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 35,
    "potAmountList": [
      35
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831290284
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "5D",
      "2C",
      "4C"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831290285
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831290302
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831295473
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831295473
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831295473
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831296326
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 50,
    "eventType": "totalPotInfo",
    "timestamp": 1599831306255
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Raise",
      "userChips": 109.67,
      "betAmount": 15,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831306255
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831306255
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831306255
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 15,
    "eventType": "betChips",
    "timestamp": 1599831306256
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831306344
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 65,
    "eventType": "totalPotInfo",
    "timestamp": 1599831307757
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 443.61,
      "betAmount": 15,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831307757
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831307757
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831307757
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 15,
    "eventType": "betChips",
    "timestamp": 1599831307758
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831308407
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 80,
    "eventType": "totalPotInfo",
    "timestamp": 1599831310455
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 106.88,
      "betAmount": 15,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831310455
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831310455
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831310455
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 15,
    "eventType": "betChips",
    "timestamp": 1599831310455
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831311416
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831311417
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831311417
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831311429
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 95,
    "eventType": "totalPotInfo",
    "timestamp": 1599831314168
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 226.76,
      "betAmount": 15,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831314168
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831314168
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831314168
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 15,
    "eventType": "betChips",
    "timestamp": 1599831314169
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831314550
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831314551
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831314551
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831314553
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "piyushchandra"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831318591
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831318592
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831318592
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831319568
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 95,
    "potAmountList": [
      95
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831319569
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "5D",
      "2C",
      "4C",
      "4S"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831319570
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831319586
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831324483
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831324483
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831324483
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831324588
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 3,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831324709
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831329807
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831329807
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831329807
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831330730
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831330730
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831330730
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831330731
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 163,
    "eventType": "totalPotInfo",
    "timestamp": 1599831334210
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Raise",
      "userChips": 158.76,
      "betAmount": 68,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831334211
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831334211
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831334211
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 68,
    "eventType": "betChips",
    "timestamp": 1599831334211
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831334723
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 6,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831341071
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831342814
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831342815
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831342815
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831343837
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 3,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599831346209
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 3,
    "caption": "BB",
    "userChips": null,
    "betAmount": 138.21,
    "userName": "rajesh232",
    "playerId": 655650,
    "avatarId": 23,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599831347336
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 3,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831348023
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 231,
    "eventType": "totalPotInfo",
    "timestamp": 1599831355256
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 375.61,
      "betAmount": 68,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831355256
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831355256
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831355256
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 68,
    "eventType": "betChips",
    "timestamp": 1599831355256
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831355821
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831355822
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831355822
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831355823
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 231,
    "potAmountList": [
      231
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831355824
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "5D",
      "2C",
      "4C",
      "4S",
      "7S"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831355824
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831355849
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 244,
    "eventType": "totalPotInfo",
    "timestamp": 1599831362269
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Raise",
      "userChips": 362.61,
      "betAmount": 13,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831362269
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831362269
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831362269
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 13,
    "eventType": "betChips",
    "timestamp": 1599831362269
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831362883
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831366905
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831369416
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831369417
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831369417
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831370013
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 1,
      "amount": 387.6
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831370013
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 1,
        "profit": 140.84,
        "totalWinAmount": "241.84",
        "userCards": [
          "CB",
          "CB"
        ],
        "bestHandCards": null
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831370014
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "eventType": "autoMuckCards",
    "timestamp": 1599831370022
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 3,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831370564
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831374761
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 5,
        "betAmount": 360.61,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 101.88,
        "userName": "pritam2525",
        "caption": null,
        "avatarId": 5,
        "playerId": 638084,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 331,
        "userName": "psycho13",
        "caption": null,
        "avatarId": 3,
        "playerId": 1157972,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 387.6,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 2,
        "betAmount": 377.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 133.21,
        "userName": "rajesh232",
        "caption": null,
        "avatarId": 23,
        "playerId": 655650,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 109.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831375787
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 4,
    "smallBlindSeatId": 5,
    "bigBlindSeatId": 7,
    "eventType": "gameInitData",
    "timestamp": 1599831375840
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      7
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831375840
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831375841
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 5,
      "amount": 2
    },
    "1": {
      "seatId": 7,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831375841
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831376881
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 17,
    "eventType": "totalPotInfo",
    "timestamp": 1599831379017
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Call",
      "userChips": 326,
      "betAmount": 5,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831379017
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831379017
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831379017
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831379018
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831379026
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599831381212
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 382.6,
      "betAmount": 5,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831381212
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831381213
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831381213
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831381213
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831381983
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831385747
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831385748
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831385748
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831386026
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831388074
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831388074
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831388074
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831389078
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599831391874
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831393265
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831393266
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831393266
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 6,
    "caption": "BB",
    "userChips": null,
    "betAmount": 100,
    "userName": "Manoharvds",
    "playerId": 535494,
    "avatarId": 13,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599831393706
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831394218
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831394832
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 25,
    "eventType": "totalPotInfo",
    "timestamp": 1599831395331
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 357.61,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831395332
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831395332
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831395332
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831395332
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831396164
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831396164
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831396164
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831396165
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 25,
    "potAmountList": [
      25
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831396166
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "QC",
      "AC",
      "KC"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831396166
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831396208
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 45,
    "eventType": "totalPotInfo",
    "timestamp": 1599831400978
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Raise",
      "userChips": 337.61,
      "betAmount": 20,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831400978
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831400978
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831400978
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831400978
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831401273
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831401274
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831401274
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831401275
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831404381
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831404382
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831404382
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831405269
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831405270
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831405271
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 65,
    "eventType": "totalPotInfo",
    "timestamp": 1599831405272
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 113.21,
      "betAmount": 20,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831405272
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831405272
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831405272
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831405273
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831405282
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 65,
    "potAmountList": [
      65
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831405282
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "QC",
      "AC",
      "KC",
      "JC"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831405283
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831405311
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831410397
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831411252
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831411253
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831411253
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831411415
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 5,
      "amount": 398.78
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831411415
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 5,
        "profit": 36.17,
        "totalWinAmount": "61.17",
        "userCards": [
          "CB",
          "CB"
        ],
        "bestHandCards": null
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831411415
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "eventType": "autoMuckCards",
    "timestamp": 1599831411424
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831416233
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 7,
        "betAmount": 99.88,
        "userName": "pritam2525",
        "caption": null,
        "avatarId": 5,
        "playerId": 638084,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 321,
        "userName": "psycho13",
        "caption": null,
        "avatarId": 3,
        "playerId": 1157972,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 382.6,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 2,
        "betAmount": 377.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 113.21,
        "userName": "rajesh232",
        "caption": null,
        "avatarId": 23,
        "playerId": 655650,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 109.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 398.78,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 100,
        "userName": "Manoharvds",
        "caption": null,
        "avatarId": 13,
        "playerId": 535494,
        "level": "SOLDIER",
        "cards": null
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831417259
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 5,
    "smallBlindSeatId": 7,
    "bigBlindSeatId": 0,
    "eventType": "gameInitData",
    "timestamp": 1599831417322
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      7
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831417324
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831417325
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 7,
      "amount": 2
    },
    "1": {
      "seatId": 0,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831417325
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831418284
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831421046
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831421047
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831421048
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831421321
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 12,
    "eventType": "totalPotInfo",
    "timestamp": 1599831422817
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Call",
      "userChips": 372.63,
      "betAmount": 5,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831422818
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831422818
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831422818
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 2,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831422818
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831423402
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 17,
    "eventType": "totalPotInfo",
    "timestamp": 1599831424427
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 108.21,
      "betAmount": 5,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831424427
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831424428
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831424428
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831424428
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831425450
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831425451
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831425451
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599831425453
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 393.78,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831425453
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831425453
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831425453
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831425453
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831425462
  }
},
{
  "event": "showChatMessage",
  "params": {
    "userName": "Kavishwer",
    "message": "Royal",
    "chatBubble": true,
    "avatarNumber": 11,
    "eventType": "showChatMessage",
    "timestamp": 1599831427907
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 40,
    "eventType": "totalPotInfo",
    "timestamp": 1599831436101
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Raise",
      "userChips": 81.88,
      "betAmount": 20,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831436101
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831436102
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831436102
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831436102
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831436448
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831439484
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831439485
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831439485
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831439499
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831441506
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831441507
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831441507
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 55,
    "eventType": "totalPotInfo",
    "timestamp": 1599831441525
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 93.21,
      "betAmount": 20,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831441525
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831441525
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831441525
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831441525
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831441537
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 70,
    "eventType": "totalPotInfo",
    "timestamp": 1599831447747
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 378.78,
      "betAmount": 20,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831447747
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831447747
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831447747
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831447747
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831448593
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 70,
    "potAmountList": [
      70
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831448595
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "QS",
      "9C",
      "9H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831448596
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831448620
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 92,
    "eventType": "totalPotInfo",
    "timestamp": 1599831454429
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Raise",
      "userChips": 59.88,
      "betAmount": 22,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831454429
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831454429
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831454429
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 22,
    "eventType": "betChips",
    "timestamp": 1599831454429
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831454737
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 114,
    "eventType": "totalPotInfo",
    "timestamp": 1599831456242
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 71.21,
      "betAmount": 22,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831456242
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831456242
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831456242
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 22,
    "eventType": "betChips",
    "timestamp": 1599831456242
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831456785
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 136,
    "eventType": "totalPotInfo",
    "timestamp": 1599831458525
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 356.78,
      "betAmount": 22,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831458525
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831458525
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831458525
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 22,
    "eventType": "betChips",
    "timestamp": 1599831458525
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831458710
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 136,
    "potAmountList": [
      136
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831458712
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "QS",
      "9C",
      "9H",
      "10H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831458712
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831458731
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 164,
    "eventType": "totalPotInfo",
    "timestamp": 1599831463337
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Raise",
      "userChips": 31.88,
      "betAmount": 28,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831463338
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831463338
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831463338
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 28,
    "eventType": "betChips",
    "timestamp": 1599831463338
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831463850
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 224,
    "eventType": "totalPotInfo",
    "timestamp": 1599831466235
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Raise",
      "userChips": 11.21,
      "betAmount": 60,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831466235
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831466236
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831466236
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 60,
    "eventType": "betChips",
    "timestamp": 1599831466236
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831466828
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 316,
    "eventType": "totalPotInfo",
    "timestamp": 1599831468625
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Raise",
      "userChips": 264.78,
      "betAmount": 92,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831468625
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831468625
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831468625
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 92,
    "eventType": "betChips",
    "timestamp": 1599831468625
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "7",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831468941
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 347.88,
    "eventType": "totalPotInfo",
    "timestamp": 1599831470381
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 7,
      "lastUserTurnAction": "Call",
      "userChips": 0,
      "betAmount": 59.88,
      "userName": "pritam2525"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831470381
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831470381
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831470382
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 7,
    "betAmount": 59.88,
    "eventType": "betChips",
    "timestamp": 1599831470382
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831470917
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 359.09,
    "eventType": "totalPotInfo",
    "timestamp": 1599831471833
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 0,
      "betAmount": 71.21,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831471834
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831471834
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831471834
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 71.21,
    "eventType": "betChips",
    "timestamp": 1599831471834
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831471909
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 338.3,
    "potAmountList": [
      315.64,
      22.66
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831471910
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "QS",
      "9C",
      "9H",
      "10H",
      "AC"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831471910
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831473066
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 3,
      "amount": 318.35
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831473066
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 3,
        "profit": 192.02,
        "totalWinAmount": "297.02",
        "winnerHandInfo": "Full house",
        "userCards": [
          "AD",
          "9D"
        ],
        "bestHandCards": [
          "9C",
          "9H",
          "AC"
        ]
      },
      {
        "seatId": 3,
        "profit": 10.33,
        "totalWinAmount": "21.33",
        "winnerHandInfo": "Full house",
        "userCards": [
          "AD",
          "9D"
        ],
        "bestHandCards": [
          "9C",
          "9H",
          "AC"
        ]
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831473066
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "0": {
      "seatId": 5,
      "cards": [
        "KC",
        "QD"
      ]
    },
    "1": {
      "seatId": 7,
      "cards": [
        "7H",
        "AS"
      ]
    },
    "eventType": "autoMuckCards",
    "timestamp": 1599831473080
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 6,
    "status": 1,
    "eventType": "playerStateChange",
    "timestamp": 1599831476343
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831479200
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 1,
        "betAmount": 380.6,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 2,
        "betAmount": 367.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 318.35,
        "userName": "rajesh232",
        "caption": null,
        "avatarId": 23,
        "playerId": 655650,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 109.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 285.57,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 95,
        "userName": "Manoharvds",
        "caption": null,
        "avatarId": 13,
        "playerId": 535494,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 321,
        "userName": "psycho13",
        "caption": null,
        "avatarId": 3,
        "playerId": 1157972,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 7,
        "betAmount": 0,
        "userName": "pritam2525",
        "caption": "sittingOut",
        "avatarId": 5,
        "playerId": 638084,
        "level": "SOLDIER",
        "cards": null
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831480236
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 0,
    "smallBlindSeatId": 1,
    "bigBlindSeatId": 2,
    "eventType": "gameInitData",
    "timestamp": 1599831480297
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831480297
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831480298
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 1,
      "amount": 2
    },
    "1": {
      "seatId": 2,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831480298
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831481333
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 17,
    "eventType": "totalPotInfo",
    "timestamp": 1599831482600
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 3,
      "lastUserTurnAction": "Call",
      "userChips": 313.35,
      "betAmount": 5,
      "userName": "rajesh232"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831482600
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831482601
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831482601
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 3,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831482601
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831483409
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 22,
    "eventType": "totalPotInfo",
    "timestamp": 1599831484841
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Call",
      "userChips": 104.67,
      "betAmount": 5,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831484842
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831484842
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831484842
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831484842
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 27,
    "eventType": "totalPotInfo",
    "timestamp": 1599831485457
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 280.57,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831485457
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831485457
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831485458
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831485458
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831485467
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 7,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831486992
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831486995
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831486995
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831486995
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831487443
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 32,
    "eventType": "totalPotInfo",
    "timestamp": 1599831489254
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Call",
      "userChips": 316,
      "betAmount": 5,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831489254
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831489255
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831489255
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831489255
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831489480
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 35,
    "eventType": "totalPotInfo",
    "timestamp": 1599831492461
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Call",
      "userChips": 377.6,
      "betAmount": 5,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831492461
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831492461
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831492461
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831492461
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831492533
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831498768
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831498768
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831498768
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831499588
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 35,
    "potAmountList": [
      35
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831499590
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "2S",
      "5H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831499591
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831499609
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 40,
    "eventType": "totalPotInfo",
    "timestamp": 1599831503258
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Raise",
      "userChips": 372.6,
      "betAmount": 5,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831503259
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831503259
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831503259
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 1,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831503259
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "2",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831503644
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 2,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Theunborn"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831507372
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831507372
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831507373
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "3",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831507779
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 3,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831519308
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831519750
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 45,
    "eventType": "totalPotInfo",
    "timestamp": 1599831523242
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Call",
      "userChips": 99.67,
      "betAmount": 5,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831523242
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831523242
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831523242
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831523242
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 50,
    "eventType": "totalPotInfo",
    "timestamp": 1599831523857
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Call",
      "userChips": 275.57,
      "betAmount": 5,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831523857
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831523857
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831523857
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 5,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831523858
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831523867
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 55,
    "eventType": "totalPotInfo",
    "timestamp": 1599831533072
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Call",
      "userChips": 90,
      "betAmount": 5,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831533072
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831533073
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831533073
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 6,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831533073
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831533861
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 60,
    "eventType": "totalPotInfo",
    "timestamp": 1599831535997
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Call",
      "userChips": 311,
      "betAmount": 5,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831535997
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831535997
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831535997
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 5,
    "eventType": "betChips",
    "timestamp": 1599831535997
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831536907
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 60,
    "potAmountList": [
      60
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831536908
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "2S",
      "5H",
      "6S"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831536908
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831536926
  }
},
{
  "event": "playerStateChange",
  "params": {
    "seatId": 3,
    "status": 4,
    "eventType": "playerStateChange",
    "timestamp": 1599831537753
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831545465
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831545465
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831545465
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831546078
  }
},
{
  "event": "userJoinGame",
  "params": {
    "seatId": 3,
    "caption": "BB",
    "userChips": null,
    "betAmount": 100,
    "userName": "TheMathematician",
    "playerId": 943790,
    "avatarId": 14,
    "cards": [
      "CB"
    ],
    "eventType": "userJoinGame",
    "timestamp": 1599831546476
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831547408
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831547409
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831547409
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "5",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831548011
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831549354
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831549354
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831549354
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831550072
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831552153
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831552154
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831552154
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831553144
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831555757
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831555757
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831555757
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831556216
  }
},
{
  "event": "potInfo",
  "params": {
    "totalPotAmount": 60,
    "potAmountList": [
      60
    ],
    "potAmountListRit": null,
    "eventType": "potInfo",
    "timestamp": 1599831556216
  }
},
{
  "event": "revealCards",
  "params": {
    "cards": [
      "3S",
      "2S",
      "5H",
      "6S",
      "10H"
    ],
    "eventType": "revealCards",
    "timestamp": 1599831556219
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831556242
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831559236
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831559236
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831559236
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831559237
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831561105
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831561105
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831561105
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831561239
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831561239
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831561239
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831561252
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Check",
      "userChips": 0,
      "betAmount": null,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831562667
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831562667
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831562667
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831563343
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 80,
    "eventType": "totalPotInfo",
    "timestamp": 1599831566611
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Raise",
      "userChips": 291,
      "betAmount": 20,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831566611
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831566611
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831566611
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 0,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831566612
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831567378
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 1,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Kavishwer"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831569349
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831569350
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831569350
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831569385
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831571344
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831571346
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831571346
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 5,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "akashpuja"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831571410
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831571411
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831571411
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "6",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831571427
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831576314
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831576315
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831576315
  }
},
{
  "event": "collectTableChips",
  "params": {
    "eventType": "collectTableChips",
    "timestamp": 1599831576541
  }
},
{
  "event": "winnerBalance",
  "params": {
    "0": {
      "seatId": 0,
      "amount": 367.46
    },
    "eventType": "winnerBalance",
    "timestamp": 1599831576541
  }
},
{
  "event": "winnerInfo",
  "params": {
    "rit": false,
    "winnerInfo": [
      {
        "seatId": 0,
        "profit": 46.46,
        "totalWinAmount": "56.46",
        "userCards": [
          "CB",
          "CB"
        ],
        "bestHandCards": null
      }
    ],
    "eventType": "winnerInfo",
    "timestamp": 1599831576542
  }
},
{
  "event": "autoMuckCards",
  "params": {
    "eventType": "autoMuckCards",
    "timestamp": 1599831576552
  }
},
{
  "event": "resetGameTable",
  "params": {
    "userCards": [],
    "eventType": "resetGameTable",
    "timestamp": 1599831581304
  }
},
{
  "event": "seatInfo",
  "params": {
    "seatInfoDataList": [
      {
        "seatId": 2,
        "betAmount": 365.63,
        "userName": "Theunborn",
        "caption": null,
        "avatarId": 13,
        "playerId": 537903,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 3,
        "betAmount": 95,
        "userName": "TheMathematician",
        "caption": null,
        "avatarId": 14,
        "playerId": 943790,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 4,
        "betAmount": 99.67,
        "userName": "prem2002",
        "caption": null,
        "avatarId": 1,
        "playerId": 1004482,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 5,
        "betAmount": 275.57,
        "userName": "akashpuja",
        "caption": null,
        "avatarId": 10,
        "playerId": 902246,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 6,
        "betAmount": 90,
        "userName": "Manoharvds",
        "caption": null,
        "avatarId": 13,
        "playerId": 535494,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 0,
        "betAmount": 367.46,
        "userName": "psycho13",
        "caption": null,
        "avatarId": 3,
        "playerId": 1157972,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      },
      {
        "seatId": 1,
        "betAmount": 372.6,
        "userName": "Kavishwer",
        "caption": null,
        "avatarId": 11,
        "playerId": 412622,
        "level": "SOLDIER",
        "cards": [
          "CB",
          "CB"
        ]
      }
    ],
    "eventType": "seatInfo",
    "timestamp": 1599831582284
  }
},
{
  "event": "gameInitData",
  "params": {
    "dealerSeatId": 1,
    "smallBlindSeatId": 2,
    "bigBlindSeatId": 3,
    "eventType": "gameInitData",
    "timestamp": 1599831582341
  }
},
{
  "event": "dealCards",
  "params": {
    "seatIndices": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "numberOfCards": 2,
    "eventType": "dealCards",
    "timestamp": 1599831582342
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "eventType": "totalPotInfo",
    "timestamp": 1599831582342
  }
},
{
  "event": "tableChips",
  "params": {
    "0": {
      "seatId": 2,
      "amount": 2
    },
    "1": {
      "seatId": 3,
      "amount": 5
    },
    "eventType": "tableChips",
    "timestamp": 1599831582342
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "4",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831583454
  }
},
{
  "event": "leaveSeat",
  "params": {
    "seatId": 5,
    "isSeated": false,
    "eventType": "leaveSeat",
    "timestamp": 1599831589612
  }
},
{
  "event": "totalPotInfo",
  "params": {
    "totalPotAmount": 27,
    "eventType": "totalPotInfo",
    "timestamp": 1599831591248
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 4,
      "lastUserTurnAction": "Raise",
      "userChips": 79.67,
      "betAmount": 20,
      "userName": "prem2002"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831591248
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831591249
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831591249
  }
},
{
  "event": "betChips",
  "params": {
    "seatId": 4,
    "betAmount": 20,
    "eventType": "betChips",
    "timestamp": 1599831591249
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 6,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "Manoharvds"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831591442
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831591443
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831591444
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "0",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831591455
  }
},
{
  "event": "lastUserTurnDetails",
  "params": {
    "currentUserActionInfo": {
      "seatId": 0,
      "lastUserTurnAction": "Fold",
      "userChips": 0,
      "betAmount": null,
      "userName": "psycho13"
    },
    "eventType": "lastUserTurnDetails",
    "timestamp": 1599831593286
  }
},
{
  "event": "advancePlayerAction",
  "params": {
    "advanceActionId": null,
    "userTurnOptions": {},
    "eventType": "advancePlayerAction",
    "timestamp": 1599831593286
  }
},
{
  "event": "stopSpinner",
  "params": {
    "eventType": "stopSpinner",
    "timestamp": 1599831593287
  }
},
{
  "event": "showSpinner",
  "params": {
    "seatId": "1",
    "totalValue": 15,
    "timerName": "TurnTime",
    "time": 15,
    "eventType": "showSpinner",
    "timestamp": 1599831593492
  }
}
]
