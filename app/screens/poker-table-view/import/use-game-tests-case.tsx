import { useEffect, useRef, useState } from 'react'

export const useTestCase = (testCase, cb, delay = undefined) => {
  const [isPlaying, setPlaying] = useState(false)
  const self = useRef({
    timer: null,
    nextIndex: 0,
  }).current

  const play = (isNext = true) => {
    const data = testCase[self.nextIndex]
    if (data) {
      cb && cb(data.event, data.params)
      isNext ? self.nextIndex++ : self.nextIndex--
    }
  }

  const runTimer = (delay = 0) => {
    self.timer = setTimeout(() => {
      const { params, event } = testCase[self.nextIndex]
      // console.tron.log(event, delay, params)
      play()
      const nextEvent = testCase[self.nextIndex + 1]

      if (nextEvent) {
        const nextDelay = (nextEvent.params.timestamp || params.timestamp) - params.timestamp
        runTimer(delay || nextDelay)
      }
    }, delay)
  }

  useEffect(() => {
    return () => {
      self.timer && clearTimeout(self.timer)
    }
  }, [])

  const togglePlay = () => {
    setPlaying(!isPlaying)
    if (isPlaying) {
      clearTimeout(self.timer)
      self.timer = null
    } else {
      runTimer(delay)
    }
  }

  const next = () => {
    play()
  }

  const prev = () => {
    play(false)
  }

  return {
    isPlaying,
    togglePlay,
    next,
    prev
  }
}
