{
   "result":"Success",
   "classObj":{
      "ritCheckBox":false,                              // USED: Whether I agree to accept RIT rules or not
      "potBetOrderRit":{},                              // USED: Split POT amount (only in case or RIT)
      "potAmount":0,                                    // USED: Total pot amount
      "players":{                                       // USED: All my notes of all players
         "aakash0212":{
            "date":"2020/08/25",
            "color":"0",
            "name":"aakash0212",
            "message":"A great poker player!"
         },
      },
      "minBuyIn":20,                                    // USED: In buy-in modal
      "maxBuyIn":200,                                   // USED: In buy-in modal
      "bigBlind":2,                                     // USED: buy-in, topup, hand history modals
      "smallBlind":1,                                   // USED: buy-in, topup, hand history modals
      "waitingListUserId":[],                           // USED: waiting list
      "gameId":1,                                       // USED: Will decide how many cards will be shown on the player
      "tableIndex":-1,                                  // USED: Player seatId (can be used to figure out whether I am sitting)
      "maxPlayers":6,                                   // USED: Total number of seats of that table
      "playerInGame":false,                             // USED: Whether user is in the game of not (e.g. took a seat and waiting for the next hand)
      "playing":false,                                  // USED: Whether I'm actually playing (can make turns)
      "autoPostBB":0,                                   // USED: Defines the state of the "Post Blind" button at the bottom (0 - invisible, 1 - visible unchecked, 2 - visible checked)
      "sitOutCheckBox":{                                // USED: Sit out options in the drawer
         "sitOutAll":0,
         "sitOutTourney":0,
         "sitOutNextHand":0,
         "sitOutNextBB":0,
         "sitOutCash":0
      },
      "playerCards":null,                               // USED: My player cards if I'm sitting and playing
      "potBetOrder":{},                                 // USED: Pot split amount for NON-RIT and RIT games
      "spectators":{
         "details":{                                        // USED: All player details
            "0":{
               "bb":false,                                  // USED: That player is betting a BB
               "userAction":null,                           // USED: The last action this player has taken
               "d":false,                                   // USED: Whether player is a dealer
               "avatarNumber":24,                           // USED: Player's avatar ID
               "tempBetBalance":162.82,                     // USED: The bet amount of the player
               "playersCards":null,                         // USED: Only shows current player cards, otherwise - null
               "userName":"RRaid",                          // USED: The username of each player
               "tierLevelName":"SOLDIER",                   // USED: The rank of the player
               "userId":564649,                             // USED: The unique user ID
               "sb":false,                                  // USED: That player is betting a SB
               "betAmount":null,                            // USED: The amount this player has bet
               "userFold":false,                            // USED: Whether user has folded
               "isSitOut":false,                            // USED: Whether user is sitting out
               "tableIndex":4,                              // USED: Player seat ID
               "status":-1                                  // USED: Values 1 and -1 = waiting for BB state, 0 = player is active
            }
         },
         "dealerCards":null                                 // USED: Table cards
      },
      "action":"InitResponse",                              // USED: Response identifier
      "timerResponse":null,                                 // USED: Information about a spinning timer
      "winnerResponse":null,                                // USED: Information about a winner animation (NEED TO BE USING)
      "antiBankingTime":20,                                 // USED: Displayed in the user stats
   },
   "timestamp":1604491172593
}



Original JSON (uncluding unused values):
{
   "result":"Success",
   "classObj":{
      "advancedCheckBoxes":false,       // Not used
      "userPosition":null,              // Not used
      "waitingList":false,              // Not used
      "userFold":false,                 // Not used
      "topUpRequestSent":false,         // Not used
      "sitoutOnBBCheckBox":false,       // Not used
      "sitoutNextHandCheckBox":false,   // Not used
      "autoMuckCheckBox":true,          // Not used
      "straddleCheckBox":false,         // Not used
      "joinWaitList":false,             // Not used
      "nextSmallBlind":null,            // Not used
      "nextBigBlind":null,              // Not used
      "nextAnte":null,                  // Not used
      "nextLevel":0,                    // Not used
      "hide":false,                     // Not used
      "tournamentTitle":null,           // Not used
      "rebuyIn":false,                  // Not used
      "autoRebuyChecked":false,         // Not used
      "rebuyAleadyGiven":false,         // Not used
      "autoAddonChecked":false,         // Not used
      "addonButtonShow":false,          // Not used
      "isStraddle":0,                   // Not used
      "initUniqueId":"1604491172592",   // Not used
      "windowType":0,                   // Not used
      "ritCheckBox":false,                              // USED: Whether I agree to accept RIT rules or not
      "potBetOrderRit":{},                              // USED: Split POT amount (only in case or RIT)
      "showExtraTimeButton":false,      // Not used
      "availableExtraTime":0,           // Not used
      "doubleRebuyIn":false,            // Not used
      "autoDoubleRebuyChecked":false,   // Not used
      "doubleRebuyAleadyGiven":false,   // Not used
      "tournamentDetails":null,         // Not used
      "handStrength":null,              // Not used
      "dealerBestCards":null,           // Not used
      "userBestCards":null,             // Not used
      "closeTable":0,                   // Not used
      "rewardsDetails":null,            // Not used
      "playerRank":0,                   // Not used
      "tempBalance":null,               // Not used
      "potAmount":0,                                    // USED: Total pot amount
      "ante":0,                         // Not used - NEED TO FIGURE OUT
      "error":0,                        // Not used - NEED TO FIGURE OUT
      "showCardDetails":null,           // Not used
      "tournamentLevelName":"NO LIMIT", // Not used
      "miniGameName":"Texas Hold'em",   // Not used (instead we generate labels based on the gameType)
      "gameResponse":true,              // Not used
      "time":null,                      // Not used
      "players":{                                       // USED: All my notes of all players
         "aakash0212":{
            "date":"2020/08/25",
            "color":"0",
            "name":"aakash0212",
            "message":""
         },
         "anirudhraj":{
            "date":"2020/09/11",
            "color":"0",
            "name":"anirudhraj",
            "message":"Notes...\nThe \n"
         },
         "kuldeepj":{
            "date":"2020/09/12",
            "color":"0",
            "name":"kuldeepj",
            "message":"12345"
         },
         "roymasvik":{
            "date":"2020/09/12",
            "color":"0",
            "name":"roymasvik",
            "message":"12345"
         }
      },
      "multiColourDeck":0,              // Not used
      "proPlayersImage":0,              // Not used
      "playerInfo":null,                // Not used
      "levelConfigId":1,                // Not used
      "avatarNumber":1,                 // Not used
      "tierLevelName":"SOLDIER",        // Not used
      "userId":1533259,                 // Not used (this is actually taken from loginResponse)
      "level":1,                        // Not used
      "roomId":103379,                  // Not used (from here)
      "sitOut":false,                   // Not used (sit out info is contained in player details below)
      "tournamentId":417490,            // Not used (from here)
      "balance":1062.69,                // Not used (from here)
      "minBuyIn":20,                                    // USED: In buy-in modal
      "maxBuyIn":200,                                   // USED: In buy-in modal
      "bigBlind":2,                                     // USED: buy-in, topup, hand history modals
      "smallBlind":1,                                   // USED: buy-in, topup, hand history modals
      "waitingListUserId":[],                           // USED: waiting list
      "anonymousTable":0,               // Not used
      "runItTwiceTable":0,              // Not used
      "playGroupId":null,               // Not used
      "gameId":1,                                       // USED: Will decide how many cards will be shown on the player
      "rake":5,                         // Not used (PokerBaazi's commission)
      "autoMuck":true,                  // Not used
      "addon":false,                    // Not used
      "playerHandTime":15,              // Not used (we have another parameter, which is more reliable in timerResponse)
      "currentPlayers":{},              // Not used
      "tableIndex":-1,                                  // USED: Player seatId (can be used to figure out whether I am sitting)
      "tournamentName":"Dazzling Deuces", // Not used
      "maxPlayers":6,                                   // USED: Total number of seats of that table
      "playerInGame":false,                             // USED: Whether user is in the game of not (e.g. took a seat and waiting for the next hand)
      "playing":false,                                  // USED: Whether I'm actually playing (can make turns)
      "straddle":false,                 // Not used
      "advancedOption":{},              // Not used
      "autoPostBB":0,                                   // USED: Defines the state of the "Post Blind" button at the bottom (0 - invisible, 1 - visible unchecked, 2 - visible checked)
      "sitOutCheckBox":{                                // USED: Sit out options in the drawer
         "sitOutAll":0,
         "sitOutTourney":0,
         "sitOutNextHand":0,
         "sitOutNextBB":0,
         "sitOutCash":0
      },
      "playerCards":null,                               // USED: My player cards if I'm sitting and playing
      "flipPlayerCards":null,           // Not used
      "potBetOrder":{},                                 // USED: Pot split amount for NON-RIT and RIT games
      "spectators":{
         "reservedUserIndexList":[],    // Not used
         "nextSmallBlind":null,         // Not used
         "nextBigBlind":null,           // Not used
         "nextAnte":null,               // Not used
         "nextLevel":0,                 // Not used
         "rebuyIn":false,               // Not used
         "autoRebuyChecked":false,      // Not used
         "rebuyAleadyGiven":false,      // Not used
         "autoAddonChecked":false,      // Not used
         "addonButtonShow":false,       // Not used
         "windowType":0,                // Not used
         "doubleRebuyIn":false,         // Not used
         "autoDoubleRebuyChecked":false,// Not used
         "doubleRebuyAleadyGiven":false,// Not used
         "tournamentDetails":null,      // Not used
         "playerRank":0,                // Not used
         "ante":null,                   // Not used
         "dealerCardsRit":null,         // Not used
         "gameResponse":true,           // Not used
         "time":null,                   // Not used
         "level":0,                     // Not used
         "roomId":103379,               // Not used
         "tournamentId":null,           // Not used
         "bigBlind":null,               // Not used
         "smallBlind":null,             // Not used
         "playGroupId":null,            // Not used
         "totalPotAmount":null,         // Not used
         "addon":false,                 // Not used
         "playerInGame":false,          // Not used
         "runItTwice":false,            // Not used
         "details":{                                        // USED: All player details
            "0":{
               "bb":false,                                  // USED: That player is betting a BB
               "userAction":null,                           // USED: The last action this player has taken
               "d":false,                                   // USED: Whether player is a dealer
               "avatarNumber":24,                           // USED: Player's avatar ID
               "levelConfigId":3,               // Not used
               "tempBetBalance":162.82,                     // USED: The bet amount of the player
               "playerInfo":null,               // Not used
               "playersCards":null,                         // USED: Only shows current player cards, otherwise - null
               "percentageToReachNextLevel":0,  // Not used
               "userName":"RRaid",                          // USED: The username of each player
               "tierLevelName":"SOLDIER",                   // USED: The rank of the player
               "userId":564649,                             // USED: The unique user ID
               "sb":false,                                  // USED: That player is betting a SB
               "isRejoin":false,                // Not used
               "betAmount":null,                            // USED: The amount this player has bet
               "userLevel":0,                   // Not used
               "imageUrl":null,                 // Not used
               "proPlayersImage":0,             // Not used
               "userFold":false,                            // USED: Whether user has folded
               "isSitOut":false,                            // USED: Whether user is sitting out
               "tableIndex":4,                              // USED: Player seat ID
               "status":-1                                  // USED: Values 1 and -1 = waiting for BB state, 0 = player is active
            }
         },
         "showCardSize":0,                      // Not used
         "iamInTable":false,                    // Not used (seems to duplicate tableIndex, playerInGame and playing)
         "preTableIndex":-1,                    // Not used
         "action":"SpectatorResponse",          // Not used
         "dealerCards":null                                 // USED: Table cards
      },
      "action":"InitResponse",                              // USED: Response identifier
      "timerResponse":null,                                 // USED: Information about a spinning timer
      "winnerResponse":null,                                // USED: Information about a winner animation (NEED TO BE USING)
      "autoBurstSitOut":0,                      // Not used
      "themeEngineObject":{                     // Not used, but we're using same set of params in AsyncStorage
         "soundType":1,
         "backGroundType":1,
         "tableType":1,
         "backCardType":1,
         "frontCardType":1,
         "autoMuck":1,
         "showBBDetails":1,
         "showAutoTableSwitching":1,
         "seatPreferenceDetails":null,
         "avatarImage":1,
         "showHandStrength":1
      },
      "messageId":0,                            // Not used
      "extraTime":15,                           // Not used
      "rakeCap":16,                             // Not used
      "rakeHeadsUp":5,                          // Not used
      "rakeCapGT3":20,                          // Not used
      "antiBankingTime":20,                                 // USED: Displayed in the user stats
      "message":"",                             // Not used
      "state":1                                 // Not used
   },
   "timestamp":1604491172593
}
