import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { AppState } from 'react-native'

export const _useGameEventsOld = (table, points, blocks) => {

  const timerRef = useRef(null)
  const store = useStores()

  const play = useCallback((sound: string, timeout = 0) => {
    return setTimeout(() => {
      try {
        table.shouldPlaySounds && !store.isAppMinimized && AudioPlayer.playSound(sound)
      } catch (err) {
        console.error('Cannot play sound, since app is in background: ', err)
      }
    }, timeout)
  }, [table])

  const processTableEvent = useCallback((event, params) => {

    const time = Date.now() - params.timestamp

    table.update(event, params)

    console.log(`Event [${table.id}/${time}/${event}]: `, JSON.stringify(params))

    switch (event) {

      default:
        break

    }

  }, [table.isTableReady])

  return { processTableEvent }
}
