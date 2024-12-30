
export const PersonalisedTargetService = {
  getPrizesForTargets: (prizes: Array<PTPrizeType>): { cashback: number; tickets: Array<PTPrizeType> } => {
    let cashback = 0
    const tickets: Array<PTPrizeType> = []
    prizes?.forEach((prize) => {
      if (prize?.type === 'cashback') {
        cashback += Number(prize.value)
      } else if (prize?.type === 'tournament' && !!prize?.tournamentName) {
        tickets.push(prize)
      }
    })
    return { cashback, tickets }
  }
}
