import { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Device, Storage } from '@utils'
import { observer } from 'mobx-react-lite'
import { isBoolean } from 'validate.js'
import { config } from '@config'
import RnSound from 'react-native-sound'
import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'

interface ActiveTableBadgeProps {}

const npsMusicSource = require('./nps-anthem.mp3')

export const NpsMusic: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const store = useStores()
  const npsMusicAdapter = useRef<RnSound>()
  const playerDetails = useRef({ currentTime: 0, playableDuration: 0 })
  const isPlaying = useRef(true)
  const playerState = store.PokerSpecialSeriesStore.isPlaying
  const progressActiveTimer = useRef(null)
  const progressTimer = useRef(0)
  const playerPreviousState = useRef(false)
  const currentRouteName = store.NavigationState.currentRouteName

  const isTable = currentRouteName === 'PokerTableMain' || (currentRouteName && currentRouteName.includes('table-'))
  const isLoggedIn = store.AuthDetails.isLoggedIn && currentRouteName

  const loadNpsMusicFile = () => {
    const asset = resolveAssetSource(npsMusicSource)
    const filepath = asset ? asset.uri.replace('file://', '') : npsMusicSource
    return new Promise((resolve, reject) => {
      npsMusicAdapter.current = new RnSound(filepath, null, (error) => {
        if (error) {
          reject(error)
          console.log('failed to load the Nps Music', error)
        }
        resolve(npsMusicAdapter.current)
        console.log('Nps Music is successfully loaded & ready to play')
      })
    })
  }

  const setPlayAndPause = (playerState) => {
    store.PokerSpecialSeriesStore.setPlayAndPause(playerState)
  }

  const reset = useRef(() => {
    npsMusicAdapter.current.stop(() => {
      // Note: If you want to play a sound after stopping and rewinding it,
      // it is important to call play() in a callback.
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      handleControlMusic(true)
    })
  }).current

  const setPlayerInfo = (playerInfo) => {

    // console.log(playerInfo,'playerInfoplayerInfoplayerInfo');

    store.PokerSpecialSeriesStore.setPlayerInfo(playerInfo)
  }

  const onProgress = useRef((playerState) => {
    clearInterval(progressActiveTimer.current)
    if (!playerState) {
      return
    }
    // get the current time of the player when it was stopped and resume the music from the current time.
    npsMusicAdapter.current.getCurrentTime(currentTime => { progressTimer.current = currentTime })
    progressActiveTimer.current = setInterval(() => {
      progressTimer.current = progressTimer.current + 1

      // reset once current loop is completed.
      if (progressTimer.current > playerDetails.current.playableDuration) {
        progressTimer.current = 0
        // handleProgressCircle(0, playerDetails.current.playableDuration)
        clearInterval(progressActiveTimer.current)
        reset()
      } else {
        setPlayerInfo({ currentTime: progressTimer.current, playerDuration: playerDetails.current.playableDuration })
        // handleProgressCircle(progressTimer.current, playerDetails.current.playableDuration)
      }
    }, 1000)
  }).current

  const pause = useRef(() => {
    npsMusicAdapter.current.pause()
  }).current

  const play = useRef(() => {
    npsMusicAdapter.current.play()
  }).current

  const handleControlMusic = useRef(async(playerState, saveState = false) => {
    playerPreviousState.current = isPlaying.current
    isPlaying.current = isBoolean(playerState) ? playerState : !isPlaying.current

    if (isPlaying.current) {
      play()
      onProgress(isPlaying.current)
    } else {
      pause()
      onProgress(isPlaying.current)
    }
  }).current

  useEffect(() => {
    let isMusicReady
    (async() => {
      try {
        await loadNpsMusicFile()
        isMusicReady = true
        playerDetails.current.playableDuration = npsMusicAdapter.current.getDuration()
      } catch (e) {
      }
      // getting the state of music when app was closed.
      const wasPlaying = await Storage.loadString(config.NPS_MUSIC_STATE.musicState, Device.isRelease)

      const autoPlay = wasPlaying === 'true' || wasPlaying === null
      if (isMusicReady) {
        handleControlMusic(autoPlay)
        setPlayAndPause(autoPlay)
      }

    })()
  }, [])

  // pause and play the music on appState change.
  useEffect(() => {
    if (store.isAppMinimized) {
      handleControlMusic(false)
    } else {
      handleControlMusic(playerPreviousState.current)
    }
  }, [store.isAppMinimized])

  // pause the music if user is on Table and release the player state if go away from table.
  useEffect(() => {
    if (isTable) {
      handleControlMusic(false)
    } else {
      handleControlMusic(playerPreviousState.current)
    }
  }, [isTable])

  useEffect(() => {
    handleControlMusic(playerState)
  }, [playerState])

  useEffect(() => {
    if (!isLoggedIn) {
      handleControlMusic(false)
    }
  }, [isLoggedIn])

  return useMemo(() => {
    return null
  }, [])
})
