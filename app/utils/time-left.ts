export const timeLeft = (endDate?: string): string => {
  if (!endDate){
    return ''
  }

  const txnDate = new Date(endDate)
  const curTime = Date.now()
  let time = ''
  const timer = txnDate.getTime() - curTime
  const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
  if (totalSecondsRemaining > 0) {
    const days = Math.ceil(totalSecondsRemaining / 86400)
    if (days > 1) {
      time = `${String(days)} days`
    } else {
      const hours = Math.floor(totalSecondsRemaining / 3600)
      const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
      time = `${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m`
    }

  }
  return time
}
