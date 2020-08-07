const gameVariantLabels = [
  { key: '1', title: 'Hold\'em' },
  { key: '2', title: 'PLO' },
  { key: '17', title: '5 PLO' },
  { key: '18', title: 'Texas 6+' },
]

export const getGameVariant = (gameId) => {
  const label = gameVariantLabels.find((item) => item.key === gameId + '')
  return label ? label.title : ''
}
