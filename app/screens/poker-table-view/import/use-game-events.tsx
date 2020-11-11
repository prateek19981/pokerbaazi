import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { AppState } from 'react-native'

export const useGameEvents = (table, points, blocks) => {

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

  const handleMain = useCallback((event, params) => {

    // const time = params && params.timestamp ? Date.now() - params.timestamp : null

    if (event === 'table-init') {
      // 1. Update static (non-animated) table state (images, badges, D-icon, open cards, total pot, bank)
      // 2. Winner animation (if relevant)
      // 3. Spinner animation (if relevant)
    }

  }, [table.isTableReady])

  return {
    handleMain
  }

}
