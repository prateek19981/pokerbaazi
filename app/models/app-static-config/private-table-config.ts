export const privateTableConfig = {
  "createTableSections": [
    {
      "key": "gameType",
      "title": "Game Type",
      "type": "buttons",
      "options": [
        { "label": "Texas Hold'em", "value": 1, "selected": true },
        { "label": "4 PLO", "value": 2, "selected": false },
        { "label": "5 PLO", "value": 17, "selected": false },
        { "label": "6 PLO", "value": 20, "selected": false }
      ]
    },
    {
      "key": "players",
      "title": "Player Per Table",
      "type": "buttons",
      "options": [
        { "label": "4 Player", "value": 4, "selected": false },
        { "label": "6 Player", "value": 6, "selected": true },
        { "label": "8 Player", "value": 8, "selected": false }
      ]
    },
    {
      "key": "blinds",
      "title": "Stakes :",
      "minValue": "0.1/0.2",
      "maxValue": "500/1K",
      "type": "slider",
      "options": [
        { "label": "0.1/0.2", "value": "0.1/0.2", "selected": true },
        { "label": "0.25/0.50", "value": "0.25/0.50", "selected": false },
        { "label": "0.5/1", "value": "0.5/1", "selected": false },
        { "label": "1/2", "value": "1/2", "selected": false },
        { "label": "2/5", "value": "2/5", "selected": false },
        { "label": "5/10", "value": "5/10", "selected": false },
        { "label": "10/25", "value": "10/25", "selected": false },
        { "label": "25/50", "value": "25/50", "selected": false },
        { "label": "50/100", "value": "50/100", "selected": false },
        { "label": "100/200", "value": "100/200", "selected": false },
        { "label": "250/500", "value": "250/500", "selected": false },
        { "label": "500/1K", "value": "500/1000", "selected": false }
      ]
    },
    {
      "key": "minBuyIn",
      "title": "Min Buy-in (Big Blinds)",
      "options": [
        { "label": "10 BB", "value": 10, "selected": false },
        { "label": "20 BB", "value": 20, "selected": true },
        { "label": "30 BB", "value": 30, "selected": false },
        { "label": "40 BB", "value": 40, "selected": false }
      ]
    },
    {
      "key": "maxBuyIn",
      "title": "Max Buy-in (Big Blinds)",
      "options": [
        { "label": "50 BB", "value": 50, "selected": false },
        { "label": "100 BB", "value": 100, "selected": true },
        { "label": "150 BB", "value": 150, "selected": false },
        { "label": "200 BB", "value": 200, "selected": false }
      ]
    }
  ],
  "createTableSectionsV2": [
    {
      "sectionLabel": "General settings",
      "sectionType": "dropdown",
      "sectionParams": {
        "miniGameTypeId": {
          "key": "miniGameTypeId",
          "title": "Game Type",
          "type": "buttons",
          "options": [
            { "label": "Hold'em", "value": "TEXAS_HOLDEM" },
            { "label": "4 PLO", "value": "PLO4" },
            { "label": "5 PLO", "value": "PLO5" },
            { "label": "6 PLO", "value": "PLO6" },
            { "label": "Super Hold'em", "value": "SUPER_HOLDEM" }
          ],
          "selectedIndex": 0
        },
        "tableSize": {
          "key": "tableSize",
          "title": "No. of seats",
          "type": "buttons",
          "options": [
            { "label": " 2 ", "value": 2 },
            { "label": " 4 ", "value": 4 },
            { "label": " 6 ", "value": 6 }
          ],
          "selectedIndex": 1
        },
        "blinds": {
          "key": "blinds",
          "title": "Stakes",
          "type": "slider",
          "options": [
            { "label": "0.5/1", "value": "0.5/1" },
            { "label": "1/2", "value": "1/2" },
            { "label": "2/5", "value": "2/5" },
            { "label": "5/10", "value": "5/10" },
            { "label": "10/25", "value": "10/25" },
            { "label": "25/50", "value": "25/50" },
            { "label": "50/100", "value": "50/100" },
            { "label": "100/200", "value": "100/200" },
            { "label": "250/500", "value": "250/500" },
            { "label": "500/1K", "value": "500/1000" },
            { "label": "1K/2K", "value": "1000/2000" }
          ],
          "selectedIndex": 0
        },
        "buyIn": {
          "key": "buyIn",
          "title": "Buy-in (Big Blinds)",
          "type": "dualSlider",
          "options": [
            { "label": "10 BB", "value": 10 },
            { "label": "20 BB", "value": 20 },
            { "label": "30 BB", "value": 30 },
            { "label": "40 BB", "value": 40 },
            { "label": "50 BB", "value": 50 },
            { "label": "100 BB", "value": 100 },
            { "label": "150 BB", "value": 150 },
            { "label": "200 BB", "value": 200 }
          ],
          "selectedIndex": 1,
          "maxBuyInIndex": 5
        }
      }
    },
    {
      "sectionLabel": "Time settings",
      "sectionType": "toggleButtons",
      "sectionParams": {
        "playerHandTime": {
          "key": "playerHandTime",
          "title": "Action Time",
          "type": "buttons",
          "options": [
            { "label": "10 sec", "value": 10 },
            { "label": "12 sec", "value": 12 },
            { "label": "15 sec", "value": 15 }
          ],
          "selectedIndex": 0
        },
        "antiBankingTime": {
          "key": "antiBankingTime",
          "title": "Anti Banking Time",
          "type": "buttons",
          "options": [
            { "label": "1 minute", "value": 1 },
            { "label": "5 minutes", "value": 5 },
            { "label": "10 minutes", "value": 10 }
          ],
          "selectedIndex": 0
        },
        "sitoutTime": {
          "key": "sitoutTime",
          "title": "Sit-out Time",
          "type": "buttons",
          "options": [
            { "label": "20 seconds", "value": 20 },
            { "label": "30 seconds", "value": 30 },
            { "label": "60 seconds", "value": 60 }
          ],
          "selectedIndex": 0
        }
      }
    },
    {
      "sectionLabel": "Advanced settings",
      "sectionType": "toggle",
      "sectionParams": {
        "isRit": {
          "key": "isRit",
          "title": "Run it twice",
          "type": "switch",
          "isSelected": true,
          "hint": "Remaining community cards open twice when 2 or more players go all-in"
        },
        "isStraddle": {
          "key": "isStraddle",
          "title": "Straddle",
          "type": "switch",
          "isSelected": true,
          "hint": "Straddle in poker is an extra bet that is placed before the cards are dealt.\n\nThe straddle bet is equal to 2x the big blind (BB)"
        },
        "isAnonymous": {
          "key": "isAnonymous",
          "title": "Anonymous",
          "type": "switch",
          "isSelected": false
        },
        "isRabbitRunAllowed": {
          "key": "isRabbitRunAllowed",
          "title": "Rabbit",
          "type": "switch",
          "isSelected": true,
          "hint": "What if? Reveal community cards that would have opened when there is no showdown"
        },
        "isEvChopAllowed": {
          "key": "isEvChopAllowed",
          "title": "EV Chop",
          "type": "switch",
          "isSelected": false,
          "hint": "Get insurance when you go all-in"
        }
      }
    }
  ],
  "ngePrivateGamesEnabled": true,
  "enabledUserIdsForEvChop": [0]
}
