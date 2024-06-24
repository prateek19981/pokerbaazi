export const ofcGameConfig = {
  "showBanners": true,
  "enableCardTracker": false,
  "enableCardTrackerClient": true,
  "enableFirstDealPlacement": true,
  "statsEnabled": false,
  "fantasyCountEnabled": false,
  "ofcHowToPlayVideoUrl": "https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/ofp-tutorial.mp4",
  "ofcRules": {
    "basicPlay": {
      "points": {
        "topRow": {
          "row1": [
            { "pair": "66", "point": "+1" },
            { "pair": "77", "point": "+2" },
            { "pair": "88", "point": "+3" },
            { "pair": "99", "point": "+4" },
            { "pair": "TT", "point": "+5" },
            { "pair": "JJ", "point": "+6" },
            { "pair": "QQ", "point": "+7" },
            { "pair": "KK", "point": "+8" },
            { "pair": "AA", "point": "+9" }
          ],
          "row2": [
            { "pair": "222", "point": "+10" },
            { "pair": "333", "point": "+11" },
            { "pair": "444", "point": "+12" },
            { "pair": "555", "point": "+13" },
            { "pair": "666", "point": "+14" },
            { "pair": "777", "point": "+15" },
            { "pair": "888", "point": "+16" },
            { "pair": "999", "point": "+17" },
            { "pair": "TTT", "point": "+18" },
            { "pair": "JJJ", "point": "+19" },
            { "pair": "QQQ", "point": "+20" },
            { "pair": "KKK", "point": "+21" },
            { "pair": "AAA", "point": "+22" }
          ]
        },
        "middleRow": [
          { "pair": "Trips", "point": "+2" },
          { "pair": "Straight", "point": "+4" },
          { "pair": "Flush", "point": "+8" },
          { "pair": "Full House", "point": "+12" },
          { "pair": "Quads", "point": "+20" },
          { "pair": "Straight Flush", "point": "+30" },
          { "pair": "Royal Flush", "point": "+50" }
        ],
        "bottomRow": [
          { "pair": "Straight", "point": "+2" },
          { "pair": "Flush", "point": "+4" },
          { "pair": "Full House", "point": "+6" },
          { "pair": "Quads", "point": "+10" },
          { "pair": "Straight Flush", "point": "+15" },
          { "pair": "Royal Flush", "point": "+25" }
        ]
      },
      "data": [
        {
          "title": "Basic Rules of Open face Poker (OFP)",
          "description": "In Pineapple Open Face Poker, or Pineapple OFP, the goal is to arrange 13 cards into three rows: three in the top, five in the middle, and five at the bottom. Each row's hand strength follows poker rankings, and players can earn bonuses, known as 'Royalties,' based on their hand's strength.",
          "imageUri": "https://mobile.alphabetabox.com/config/assets/ofc/ofc-rules-board-cards.webp"
        },
        {
          "title": "A Valid Hand",
          "description": "Bottom row must be stronger than or equal to the middle row and the middle row must be stronger than or equal to the top row. Otherwise, the hand is considered fouled. All royalty points are forfeited if the hand has fouled. A fouled hand loses in all three rows to any valid hand and is scooped."
        },
        {
          "title": "Fantasy Land (FL)",
          "description": "Player(s) who sets a valid hand with QQ or above for the top row can enter FL for the next hand. During the next hand, each player in FL receives fourteen cards dealt at once, and discards one card before setting their hand into three rows face-down. In order to remain in FL, the hand during FL has to satisfy either of the following two conditions: 1. Three of a kind for the top row; 2.Quads or better for the bottom row."
        }
      ]
    },
    "advancedPlay": {
      "title": "In addition to Progressive, Ultimate variant is also available",
      "rules": [
        {
          "heading": "Progressive",
          "description": "After entering Fantasy with the top row consisting of QQ/KK/AA or above, players will receive 14/15/16 cards respectively, but will receive only 14 cards if they enter re-fantasy."
        },
        {
          "heading": "Ultimate",
          "description": "Ultimate OFP Mode is played under the same rules of Progressive OFP Mode, except when players enter re-fantasy, the number of cards dealt will be the same as in fantasy, rather than 14 dealt cards."
        }
      ]
    },
    "scoring": [
      {
        "key": 1,
        "description": "1. During scoring, the score of each row is calculated first, including royalties and the net win/loss of the row itself. Then the total points are obtained by adding up the scores as well as adding any scoop bonus, and the player's profit = total, points * blind."
      },
      {
        "key": 2,
        "description": "2. UTG player will score against the MP player, followed by scoring against BTN. Lastly, MP player will score against BTN."
      },
      {
        "key": 3,
        "description": "3. The maximum that a player can win or lose is the amount of chips that one has on the table at the start of each hand. In the event that a player does not have sufficient chips to pay in full, players have to follow the order of scoring in Rule 2."
      }
    ]
  },
  "ofcHowToPlay": {
    "headerImageUri": "https://mobile.alphabetabox.com/config/assets/ofc/ofc-htp-header.webp",
    "headerImageRatio": 0.966,
    "headerImageRedirection": {
      "redirectionType": "SCREEN",
      "redirectionParams": {
        "redirectionUrl": "AllOfcPromotions"
      }
    },
    "introText": "In Open Face Poker, you get 17 cards in a set of 5 rounds. The goal is to arrange 13 cards in 3 rows and discard 4 in successive rounds. The bottom row must have 5 cards with the strongest hand, middle row 5 cards with 2nd best hand and top row 3 cards with 3rd best hand. Hand ranking is the same as Texas Hold’em and the winner is decided on a row-by-row comparison based on a point-based system.",
    "videoImageUri": "https://mobile.alphabetabox.com/config/assets/ofc/ofc-htp-video-thumb.webp",
    "videoImageRedirection": {
      "redirectionType": "WEBLINK",
      "redirectionParams": {
        "redirectionUrl": "https://www.youtube.com/embed/3GtoA4meB0g?si=51i8Ts4_GNOJqqo7",
        "browserRedirection": "internal",
        "showHeader": true,
        "headerColor": "#1f6b48",
        "browserHeaderName": "How To Play OFP"
      }
    },
    "middleBottomRowData": {
      "title": "Open Face Poker Bottom & Middle Hands Score Sheet",
      "header": ["Hand", "Bottom Hand", "Middle Hand"],
      "content": [
        ["Trips", "0 Points", "2 Points"],
        ["Straight", "2 Points", "4 Points"],
        ["Flush", "4 Points", "8 Points"],
        ["Full House", "6 Points", "12 Points"],
        ["Quads", "10 Points", "20 Points"],
        ["Straight Flush", "15 Points", "30 Points"],
        ["Royal Flush", "25 Points", "50 Points"]
      ]
    },
    "topRowData": {
      "title": "Open Face Poker Top Hands Score Sheet",
      "header": ["Hand", "Pair", "Trips"],
      "content": [
        ["2s", "0 Points", "10 Points"],
        ["3s", "0 Points", "11 Points"],
        ["4s", "0 Points", "12 Points"],
        ["5s", "0 Points", "13 Points"],
        ["6s", "1 Points", "14 Points"],
        ["7s", "2 Points", "15 Points"],
        ["8s", "3 Points", "16 Points"],
        ["9s", "4 Points", "17 Points"],
        ["10s", "5 Points", "18 Points"],
        ["Js", "6 Points", "19 Points"],
        ["Qs", "7 Points", "20 Points"],
        ["Ks", "8 Points", "21 Points"],
        ["As", "9 Points", "22 Points"]
      ]
    },
    "fantasyImageUri": "https://mobile.alphabetabox.com/config/assets/ofc/ofc-fantasy-htp.webp",
    "fantasyImageRatio": 1.8
  },
  "ofcTipConfig": {
    "enabled": true,
    "ofcTipEnterFantasyMaxCount": 2,
    "ofcTipGameTypeMaxCount": 2,
    "ofcTipReFantasyMaxCount": 2,
    "ofcTipAutomaticPlacementMaxCount": 2,
    "readySnackbarMessage": "A new player has joined on your OFP table",
    "gameStartingSnackbarMessage": "Your OFP game is starting now",
    "ofcTipReFantasyHeader": "OFP Tip: Re-Fantasy",
    "ofcTipReFantasyMessage": "In order to remain in Fantasy Land, set a valid hand along with any one of these combinations:\n\n  • 'Three of a Kind' in the top row\n  • 'Quads' or higher in the bottom row",
    "ofcTipGameTypeHeader": "OFP Tip: Progressive & Ultimate",
    "ofcTipGameTypeMessage": "• In Progressive OFP, players enter Fantasy Land with 14, 15, or 16 cards based on hand strength but receive only 14 cards in Re-Fantasy\n\n• In Ultimate OFP, players receive the same number of cards in Re-Fantasy as in their previous Fantasy Hand",
    "ofcTipEnterFantasyHeader": "OFP Tip: Fantasy Land",
    "ofcTipEnterFantasyMessage": "To enter Fantasy Land, set a valid hand with 'QQ' or above in the top row\n\nPlayers that enter Fantasy Land are dealt all cards at once in the next hand, as per below:\n  • 14 cards for 'QQ'\n  • 15 cards for 'KK'\n  • 16 cards for 'AA' and above",
    "ofcTipAutoPlacementMessage": "First 5 cards are automatically placed on the bottom row for you to arrange",
    "ofcTipCardTrackerMessage": "The 'Card tracker' keeps track of all cards dealt to you and those being used by your opponents."
  },
  "practiceInCashConfig": {
    "enabled": true,
    "maxBalance": 100
  },
  "ofcTagsConfig": {
    "tagsEnabled": true,
    "tagInfo": [
      {
        "fantasyGroupId": 2,
        "pointValue": 1000,
        "imageUrl": "https://mobile.pokerbaazi.com/config/assets/cash-table-tags/image_ofp_vip_tag_progressive.webp",
        "imageWidth": 60,
        "imageHeight": 18
      },
      {
        "fantasyGroupId": 17,
        "pointValue": 1000,
        "imageUrl": "https://mobile.pokerbaazi.com/config/assets/cash-table-tags/image_ofp_vip_tag_ultimate.webp",
        "imageWidth": 60,
        "imageHeight": 18
      }
    ]
  }
}
