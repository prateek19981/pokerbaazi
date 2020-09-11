export const mockEvents = [
  {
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
  }
]
