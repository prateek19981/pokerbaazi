export const npcConfig = {
  infoRedirectionLink: 'https://msite.pokerbaazi.com/npchampion',
  npcRulesData: [
    {
      id: 0,
      points: [
        {
          id: 0,
          text: 'From State Glory to National Greatness, start your journey at the National Poker Series 2025 and rise to represent your state on Indian poker’s grandest stage: the National Poker Champion Showdown in Goa!'
        },
        {
          id: 1,
          text: 'We\'re talking about an opportunity where the best-of-the-best go all in and battle it out for one title - India’s First-Ever National Poker Champion.'
        }
      ]
    },
    {
      id: 1,
      header: 'Road to becoming National Poker Champion',
      points: [
        {
          id: 0,
          text: 'Step 1: Top the Medal Tally Leaderboard in your State during the National Poker Series India 2025 and  win a prize of ₹2,00,000 in the form of unused cash'
        },
        {
          id: 1,
          text: 'Step 2: Be among the Top 12 Medallists on the India Leaderboard '
        },
        {
          id: 2,
          text: 'Step 3: Play the 5-day Offline Event in Goa during the month of April 2025 for the Winner-Takes-All 1 Crore Prize'
        },
        {
          id: 3,
          text: 'Step 4: Win a 1 Crore Freeroll to be hosted online on PokerBaazi, one week after the Showdown concludes, for players from your State who have played at least one tournament (excluding Satellites) in the National Poker Series India 2025'
        }
      ]
    },
    {
      id: 2,
      header: 'Tiebreaker Criteria',
      points: [
        {
          id: 0,
          text: 'In case multiple players have the same points on both the State and India Leaderboards, the criteria used to determine the leaderboard winners will be as follows:',
          subComponent: 'rankPriority'
        }
      ]
    },
    {
      id: 3,
      header: 'NPC Explained'
    },
    {
      id: 4,
      header: 'State Leaderboard',
      points: [
        {
          id: 0,
          text: 'The 1st ranked player from each State/Union Territory Leaderboard, determined by total points based on Medal Tally, win a prize of ₹2,00,000 in the form of unused cash. Only the highest-ranked player in each State/Union Territory qualifies for the National Poker Champion Showdown.'
        },
        {
          id: 1,
          text: 'In the event of a tie in points, the winner will be determined based on the number of gold medals won. If still tied, the number of silver medals won, and so forth.'
        }
      ]
    },
    {
      id: 5,
      header: 'India Leaderboard',
      points: [
        {
          id: 0,
          text: 'The India Leaderboard ranks the toppers from each State/Union Territory Leaderboard in descending order of the Medal Tally points. The top 12 players on India Leaderboard, based on total points earned from medals, qualify for the 5-Day Offline Event in Goa.'
        }
      ]
    },
    {
      id: 6,
      header: 'National Poker Champion Showdown Offline Event',
      points: [
        {
          id: 0,
          text: 'The National Poker Champion Showdown is a 5-day offline Winner-Takes-All event, held in Goa, with a grand prize of ₹1,00,00,000.'
        }
      ]
    },
    {
      id: 7,
      header: '1 Crore Freeroll for the Winner’s State',
      points: [
        {
          id: 0,
          text: 'All players from the home state of the National Poker Champion Showdown’s Winner, who have participated in at least one tournament (excluding Satellites) in National Poker Series India 2025, qualify for a ₹1,00,00,000 Freeroll Event.'
        },
        { id: 1, text: 'The Freeroll will be held online on PokerBaazi, one week after the conclusion of the Showdown.' }
      ]
    }
  ],
  priorityList: [
    { index: 0, text: 'A. No. of Gold Medals' },
    { index: 1, text: 'B. No. of Silver Medals' },
    { index: 2, text: 'C. No. of Bronze Medals' },
    { index: 3, text: 'D. No. of Tournaments Cashed' },
    { index: 4, text: 'E. Total Winnings in the Series' }
  ]
}
