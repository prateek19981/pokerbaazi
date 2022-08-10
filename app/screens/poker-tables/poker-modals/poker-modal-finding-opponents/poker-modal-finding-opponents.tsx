import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, AppState, View } from 'react-native'

import { CustomLottieView } from '@components'

import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'

import findingOpponents from './assets/finding-opponent-lottie.json'
import { PokerModalFindingOpponentsProps } from './poker-modal-finding-opponents.props'
import { styles } from './poker-modal-finding-opponents.style'
import { AudioPlayer } from '@utils'
import { Logger } from '@baazi-games/rn-services-logger'
import { Sentry } from '@services'
import { config } from '@config'
import { useStores } from '@models'

export const PokerModalFindingOpponents: React.FunctionComponent<PokerModalFindingOpponentsProps> = memo(
  forwardRef((props, ref) => {
    const containerRef = useRef<View>(null)
    const lottieRef = useRef<any>(null)
    const isVisible = useRef(false)
    const animatedValue = useRef(new Animated.Value(0)).current
    const state = useRef({ appState: null }).current
    const store = useStores()

    const _handleAppStateChange = nextAppState => {
      try {
        if (isVisible.current && state.appState?.match(/inactive|background/) && nextAppState === 'active') {
          lottieRef?.current?.play()
        }
        state.appState = nextAppState
      } catch (e) {
        Sentry.log(`'[_handleAppStateChange_ERROR_FINDING_OPPONENTS]': ${e}`)
        Logger.error('[_handleAppStateChange_ERROR_FINDING_OPPONENTS]', e)
      }
    }

    useEffect(() => {
      AppState.addEventListener('change', _handleAppStateChange)
      return () => {
        AppState.removeEventListener('change', _handleAppStateChange)
      }
    }, [])

    const show = useRef(() => {
      if (!isVisible.current) {
        isVisible.current = true
        containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        if (store.PokerTables.isSoundSelected && !store.isAppMinimized && config.ENABLE_AUDIO) {
          AudioPlayer.playSoundNew('zoomFastFold', false).then(() => {})
        }
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: DURATION_BLOCKS.FINDING_OPPONENTS_SHOW,
          delay: DURATION_BLOCKS.FINDING_OPPONENTS_DELAY,
          useNativeDriver: true,
        }).start(() => {
          lottieRef?.current?.play()
        })
      }
    }).current

    const hide = useRef(() => {
      if (isVisible.current) {
        isVisible.current = false
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: DURATION_BLOCKS.FINDING_OPPONENTS_HIDE,
          useNativeDriver: true,
        }).start(() => {
          containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          lottieRef.current?.pause()
          lottieRef.current?.reset()
        })

      }
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        <Animated.View ref={containerRef} style={[styles.Container, { opacity: animatedValue, transform: [{ scale: animatedValue }] }]}>
          <CustomLottieView
            ref={lottieRef}
            loop={true}
            source={findingOpponents}
            style={styles.FindingLottie}
          />
        </Animated.View>
      </>
    )
  }),
  () => true,
)
