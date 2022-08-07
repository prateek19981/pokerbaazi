export const privateTableConfig = {
  createTableSections: [
    {
      key: "gameType",
      title: "Game Type",
      type: "buttons",
      options: [
        { label: "Texas Hold'em", value: 1, selected: true },
        { label: "4 PLO", value: 2, selected: false },
        { label: "5 PLO", value: 17, selected: false },
        { label: "6 PLO", value: 20, selected: false }
      ]
    },
    {
      key: "players",
      title: "Player Per Table",
      type: "buttons",
      options: [
        { label: "4 Player", value: 4, selected: false },
        { label: "6 Player", value: 6, selected: true },
        { label: "8 Player", value: 8, selected: false }
      ]
    },
    {
      key: "blinds",
      title: "Stakes :",
      minValue: "0.25/0.50",
      maxValue: "500/1K",
      type: "slider",
      options: [
        { label: "0.25/0.50", value: "0.25/0.50", selected: true },
        { label: "0.5/1", value: "0.5/1", selected: false },
        { label: "1/2", value: "1/2", selected: false },
        { label: "2/5", value: "2/5", selected: false },
        { label: "5/10", value: "5/10", selected: false },
        { label: "10/25", value: "10/25", selected: false },
        { label: "25/50", value: "25/50", selected: false },
        { label: "50/100", value: "50/100", selected: false },
        { label: "100/200", value: "100/200", selected: false },
        { label: "250/500", value: "250/500", selected: false },
        { label: "500/1K", value: "500/1000", selected: false }
      ]
    },
    {
      key: "minBuyIn",
      title: "Min Buy-in (Big Blinds)",
      options: [
        { label: "10 BB", value: 10, selected: false },
        { label: "20 BB", value: 20, selected: true },
        { label: "30 BB", value: 30, selected: false },
        { label: "40 BB", value: 40, selected: false }
      ]
    },
    {
      key: "maxBuyIn",
      title: "Max Buy-in (Big Blinds)",
      options: [
        { label: "50 BB", value: 50, selected: false },
        { label: "100 BB", value: 100, selected: true },
        { label: "150 BB", value: 150, selected: false },
        { label: "200 BB", value: 200, selected: false }
      ]
    }
  ]
}
