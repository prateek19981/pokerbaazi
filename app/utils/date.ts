const min = 60 * 1000
const hour = 60 * min
const day = 24 * hour

const formats = {
  min,
  hour,
  day,
}

const getInFormat = (value, format) => {
  const v = Math.floor(value / formats[format])

  return [v, value - v * formats[format]]
}

export const getDateDiffInMiliseconds = (firstDate, secondDate) => {
  return new Date(secondDate).valueOf() - new Date(firstDate).valueOf()
}

export const getFormattedDate = (timeInMilis) => {
  const [days, restMs] = getInFormat(timeInMilis, 'day')
  const [hours, resMs2] = getInFormat(restMs, 'hour')
  const [minutes] = getInFormat(resMs2, 'min')
  return [days, hours, minutes]
}
