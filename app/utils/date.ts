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

export const getDateDiff = (firstDate, secondDate) => {
  const first = new Date(firstDate)
  const second = new Date(secondDate)
  const diff = second.valueOf() - first.valueOf()

  if (diff < 0 || typeof diff !== 'number') {
    return [0, 0, 0]
  }

  const [days, restMs] = getInFormat(diff, 'day')
  const [hours, resMs2] = getInFormat(restMs, 'hour')
  const [minutes] = getInFormat(resMs2, 'min')

  return [days, hours, minutes]
}
