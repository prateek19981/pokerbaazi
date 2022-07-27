export const privateTableConfig = {
  createTableSections: [
    {
      key: 'gameType',
      title: 'Game Type',
      type: 'buttons',
      options: [
        { option: 'Texas Hold\'em', selected: true, gameType: 1 },
        { option: '4 PLO', selected: false, gameType: 2 },
        { option: '5 PLO', selected: false, gameType: 17 },
        { option: '6 PLO', selected: false, gameType: 20 },
      ]
    },
    {
      key: 'players',
      title: 'Player Per Table',
      type: 'buttons',
      options: [
        { option: '4 Player', selected: false, players: 4 },
        { option: '6 Player', selected: true, players: 6 },
        { option: '8 Player', selected: false, players: 8 },
      ]
    },
    {
      key: 'blinds',
      title: 'Stakes :',
      minValue: '0.25/0.50',
      maxValue: '500/1K',
      type: 'slider',
      options: [
        { label: '0.25/0.50', value: '0.25/0.50' },
        { label: '0.5/1', value: '0.5/1' },
        { label: '1/2', value: '1/2' },
        { label: '2/5', value: '2/5' },
        { label: '5/10', value: '5/10' },
        { label: '10/25', value: '10/25' },
        { label: '25/50', value: '25/50' },
        { label: '50/100', value: '50/100' },
        { label: '100/200', value: '100/200' },
        { label: '250/500', value: '250/500' },
        { label: '500/1K', value: '500/1000' },
      ]
    },
    {
      key: 'minBuyIn',
      title: 'Min Buy-in (Big Blinds)',
      options: [
        { option: '10 BB', selected: false, minBuyIn: 10 },
        { option: '20 BB', selected: true, minBuyIn: 20 },
        { option: '30 BB', selected: false, minBuyIn: 30 },
        { option: '40 BB', selected: false, minBuyIn: 40 },
      ]
    },
    {
      key: 'maxBuyIn',
      title: 'Max Buy-in (Big Blinds)',
      options: [
        { option: '50 BB', selected: false, maxBuyIn: 50 },
        { option: '100 BB', selected: true, maxBuyIn: 100 },
        { option: '150 BB', selected: false, maxBuyIn: 150 },
        { option: '200 BB', selected: false, maxBuyIn: 200 },
      ]
    },
  ]
}
