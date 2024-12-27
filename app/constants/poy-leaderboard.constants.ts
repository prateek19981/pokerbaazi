export const SECTION_NAMES = {
  WHAT_IS_POY: 'WHAT_IS_POY',
  HOW_POINT_CALCULATED: 'HOW_POINT_CALCULATED',
  RANK_WIDGET: 'RANK_WIDGET',
  FOR_MORE_UPDATES: 'FOR_MORE_UPDATES',
  FAQ: 'FAQ',
  TERM_AND_CONDITIONS: 'TERM_AND_CONDITIONS',
  MY_PERFORMANCE: 'MY_PERFORMANCE',
  TOURNAMENT_PLAYED: 'TOURNAMENT_PLAYED',
  POY_USERS_LIST: 'POY_USERS_LIST',
  HIGHLIGHTS: 'HIGHLIGHTS'
}
export enum LIST_SECTIONS {
  HEADER = 'HEADER',
  RANK = 'RANK',
  ITEM = 'ITEM'
}

export const isPreCase = (poyConfig) => {
  const { preCase } = poyConfig || {}
  const { startDate } = preCase || {}
  const txnDate = new Date(startDate)
  const curTime = Date.now()
  const timer = txnDate.getTime() - curTime
  return timer >= 0
}
