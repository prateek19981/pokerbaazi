export const privateTableConfig = {
  createTableSections: [
    {
      key: 'gameType',
      options: [
        {
          label: 'Texas Hold\'em',
          selected: true,
          value: 1
        },
        {
          label: '4 PLO',
          selected: false,
          value: 2
        },
        {
          label: '5 PLO',
          selected: false,
          value: 17
        },
        {
          label: '6 PLO',
          selected: false,
          value: 20
        }
      ],
      title: 'Game Type',
      type: 'buttons'
    },
    {
      key: 'players',
      options: [
        {
          label: '4 Player',
          selected: false,
          value: 4
        },
        {
          label: '6 Player',
          selected: true,
          value: 6
        },
        {
          label: '8 Player',
          selected: false,
          value: 8
        }
      ],
      title: 'Player Per Table',
      type: 'buttons'
    },
    {
      key: 'blinds',
      maxValue: '500/1K',
      minValue: '0.5/1',
      options: [
        {
          label: '0.5/1',
          selected: false,
          value: '0.5/1'
        },
        {
          label: '1/2',
          selected: false,
          value: '1/2'
        },
        {
          label: '2/5',
          selected: false,
          value: '2/5'
        },
        {
          label: '5/10',
          selected: false,
          value: '5/10'
        },
        {
          label: '10/25',
          selected: false,
          value: '10/25'
        },
        {
          label: '25/50',
          selected: false,
          value: '25/50'
        },
        {
          label: '50/100',
          selected: false,
          value: '50/100'
        },
        {
          label: '100/200',
          selected: false,
          value: '100/200'
        },
        {
          label: '250/500',
          selected: false,
          value: '250/500'
        },
        {
          label: '500/1K',
          selected: false,
          value: '500/1000'
        }
      ],
      title: 'Stakes :',
      type: 'slider'
    },
    {
      key: 'minBuyIn',
      options: [
        {
          label: '10 BB',
          selected: false,
          value: 10
        },
        {
          label: '20 BB',
          selected: true,
          value: 20
        },
        {
          label: '30 BB',
          selected: false,
          value: 30
        },
        {
          label: '40 BB',
          selected: false,
          value: 40
        }
      ],
      title: 'Min Buy-in (Big Blinds)'
    },
    {
      key: 'maxBuyIn',
      options: [
        {
          label: '50 BB',
          selected: false,
          value: 50
        },
        {
          label: '100 BB',
          selected: true,
          value: 100
        },
        {
          label: '150 BB',
          selected: false,
          value: 150
        },
        {
          label: '200 BB',
          selected: false,
          value: 200
        }
      ],
      title: 'Max Buy-in (Big Blinds)'
    }
  ],
  createTableSectionsV2: [
    {
      sectionLabel: 'General settings',
      sectionParams: {
        blinds: {
          key: 'blinds',
          options: [
            {
              label: '0.5/1',
              value: '0.5/1'
            },
            {
              label: '1/2',
              value: '1/2'
            },
            {
              label: '2/5',
              value: '2/5'
            },
            {
              label: '5/10',
              value: '5/10'
            },
            {
              label: '10/25',
              value: '10/25'
            },
            {
              label: '25/50',
              value: '25/50'
            },
            {
              label: '50/100',
              value: '50/100'
            },
            {
              label: '100/200',
              value: '100/200'
            },
            {
              label: '250/500',
              value: '250/500'
            },
            {
              label: '500/1K',
              value: '500/1000'
            },
            {
              label: '1K/2K',
              value: '1000/2000'
            }
          ],
          selectedIndex: 0,
          title: 'Stakes',
          type: 'slider'
        },
        buyIn: {
          key: 'buyIn',
          maxBuyInIndex: 5,
          options: [
            {
              label: '10 BB',
              value: 10
            },
            {
              label: '20 BB',
              value: 20
            },
            {
              label: '30 BB',
              value: 30
            },
            {
              label: '40 BB',
              value: 40
            },
            {
              label: '50 BB',
              value: 50
            },
            {
              label: '100 BB',
              value: 100
            },
            {
              label: '150 BB',
              value: 150
            },
            {
              label: '200 BB',
              value: 200
            }
          ],
          selectedIndex: 1,
          title: 'Buy-in (Big Blinds)',
          type: 'dualSlider'
        },
        miniGameTypeId: {
          key: 'miniGameTypeId',
          options: [
            {
              label: 'Hold\'em',
              value: 'TEXAS_HOLDEM'
            },
            {
              label: '4 PLO',
              value: 'PLO4'
            },
            {
              label: '5 PLO',
              value: 'PLO5'
            },
            {
              label: '6 PLO',
              value: 'PLO6'
            },
            {
              label: 'Super Hold\'em',
              value: 'SUPER_HOLDEM'
            }
          ],
          selectedIndex: 0,
          title: 'Game Type',
          type: 'buttons'
        },
        tableSize: {
          key: 'tableSize',
          options: [
            {
              label: ' 2 ',
              value: 2
            },
            {
              label: ' 4 ',
              value: 4
            },
            {
              label: ' 6 ',
              value: 6
            }
          ],
          selectedIndex: 1,
          title: 'No. of seats',
          type: 'buttons'
        }
      },
      sectionType: 'dropdown'
    },
    {
      sectionLabel: 'Time settings',
      sectionParams: {
        antiBankingTime: {
          key: 'antiBankingTime',
          options: [
            {
              label: '1 minute',
              value: 1
            },
            {
              label: '5 minutes',
              value: 5
            },
            {
              label: '15 minutes',
              value: 15
            },
            {
              label: '30 minutes',
              value: 30
            },
            {
              label: '60 minutes',
              value: 60
            }
          ],
          selectedIndex: 1,
          title: 'Anti Banking Time',
          type: 'buttons'
        },
        playerHandTime: {
          key: 'playerHandTime',
          options: [
            {
              label: '10 sec',
              value: 10
            },
            {
              label: '12 sec',
              value: 12
            },
            {
              label: '15 sec',
              value: 15
            }
          ],
          selectedIndex: 1,
          title: 'Action Time',
          type: 'buttons'
        },
        sitoutTime: {
          key: 'sitoutTime',
          options: [
            {
              label: '20 seconds',
              value: 20
            },
            {
              label: '30 seconds',
              value: 30
            },
            {
              label: '40 seconds',
              value: 40
            },
            {
              label: '50 seconds',
              value: 50
            },
            {
              label: '1 minute',
              value: 60
            }
          ],
          selectedIndex: 3,
          title: 'Sit-out Time',
          type: 'buttons'
        }
      },
      sectionType: 'toggleButtons'
    },
    {
      sectionLabel: 'Advanced settings',
      sectionParams: {
        isAnonymous: {
          isSelected: false,
          key: 'isAnonymous',
          title: 'Anonymous',
          type: 'switch'
        },
        isEvChopAllowed: {
          hint: 'Get insurance when you go all-in',
          isSelected: false,
          key: 'isEvChopAllowed',
          title: 'EV Chop',
          type: 'switch'
        },
        isRabbitRunAllowed: {
          hint: 'What if? Reveal community cards that would have opened when there is no showdown',
          isSelected: true,
          key: 'isRabbitRunAllowed',
          title: 'Rabbit',
          type: 'switch'
        },
        isRit: {
          hint: 'Remaining community cards open twice when 2 or more players go all-in',
          isSelected: true,
          key: 'isRit',
          title: 'Run it twice',
          type: 'switch'
        },
        isStraddle: {
          hint: 'Straddle in poker is an extra bet that is placed before the cards are dealt.\n\nThe straddle bet is equal to 2x the big blind (BB)',
          isSelected: true,
          key: 'isStraddle',
          title: 'Straddle',
          type: 'switch'
        }
      },
      sectionType: 'toggle'
    }
  ],
  enabledUserIdsForEvChop: [0],
  ngePrivateGamesEnabled: false
}
