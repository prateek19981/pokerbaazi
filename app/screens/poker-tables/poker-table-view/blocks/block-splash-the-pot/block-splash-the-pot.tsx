import { AudioPlayer, getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { SPLASH_TAB_TYPE } from '../../../poker-table-main/components'
import { BlockSplashThePotComponentRef, BlockSplashThePotProps, BlockSplashThePotRef, SplashDropParams } from './block-splash-the-pot.props'
import { SplashAnimation, SplashAnimationRef } from './components/splash-animation/splash-animation'
import { ISplashPlaceholderRef, SplashPlaceholder, VISIBLE_ELEMENT } from './components/splash-placeholder'
import { GameVariants } from '@constants'
import { useStores } from '@models'

export const TimelineConstants = {
  ResetSplash: 100,
  ThrowShow: 200,
  SplashShrink: 250,
  ThrowTravel: 500,
  TeaseSplash: 1500
}

export const BlockSplashThePotComponent = forwardRef((props: BlockSplashThePotProps, ref: Ref<BlockSplashThePotComponentRef>) => {
  const { table, points, sharedComponents } = props

  const store = useStores()

  const splashAnimationRef = useRef<SplashAnimationRef>(null)
  const splashPlaceholderRef = useRef<ISplashPlaceholderRef>(null)
  const timeoutRef = useRef<any>(undefined)

  const reset = useRef(() => {
    clearTimeout(timeoutRef.current)
    splashAnimationRef.current?.reset()
    AudioPlayer.stopAudio('splashMegaLottie')
    AudioPlayer.stopAudio('splashNormalLottie')
    // AudioPlayer.stopAudio('splashMegaWinner')
    // AudioPlayer.stopAudio('splashNormalWinner')
    splashPlaceholderRef.current?.setIsVisible(VISIBLE_ELEMENT.SPLASH)
  }).current

  const showSplashAnimation = useRef((splashDrop: SplashDropParams, animate: boolean) => {
    reset()
    splashAnimationRef.current?.showSplashAnimation(splashDrop, animate)
    if (splashDrop.amount && table?.tableIndex >= 0) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        sharedComponents?.tableTabs?.current?.updateSplashTab(table.tableIndex, SPLASH_TAB_TYPE.DROPPING)
      }, 3000)
    }
  }).current

  const showSplashWinnerAnimation = useRef((winnerSeatIds: number[] = []) => {
    splashAnimationRef.current?.showSplashWinnerAnimation(winnerSeatIds)
  }).current

  const onSplashAnimationStarted = useRef(() => {
    splashPlaceholderRef.current?.setIsVisible(VISIBLE_ELEMENT.NONE)
  }).current

  const onSplashAnimationFinished = useRef(() => {
    splashPlaceholderRef.current?.setIsVisible(VISIBLE_ELEMENT.SPLASHED)
    table?.c?.fireAnimationEvent('table-splash-the-pot-animation-hide', {})
  }).current

  const handleSplashStatsOpen = useRef(() => {
    sharedComponents.splashStats?.current?.show()
    const gameState = table?.c?.gameState
    trackEventCleverTap(TRACK_EVENTS.STP_ICON_CLICKED, store.AuthStore, {
      list_type: getGameListType(gameState),
      game_type: GameVariants[table?.gameId],
      big_blind: gameState?.gameBigBlind
    })
  }).current

  useImperativeHandle(ref, () => ({
    reset,
    showSplashAnimation,
    showSplashWinnerAnimation
  }))

  useEffect(() => (() => {
    clearTimeout(timeoutRef.current)
  }), [])

  return (
    <>
      <SplashPlaceholder ref={splashPlaceholderRef} handleSplashStatsOpen={handleSplashStatsOpen} />
      <SplashAnimation
        ref={splashAnimationRef}
        onSplashAnimationStarted={onSplashAnimationStarted}
        onSplashAnimationFinished={onSplashAnimationFinished}
        table={table}
        points={points}
        reset={reset}
      />
    </>
  )
})

export const BlockSplashThePot = forwardRef((props: BlockSplashThePotProps, ref: Ref<BlockSplashThePotRef>) => {
  const splashThePotRef = useRef<BlockSplashThePotRef>(null)

  const { table, points, sharedComponents, blocksNotInitialized } = props

  const [isSplashEnabledOnTable, setIsSplashEnabledOnTable] = useState<boolean>(false)

  const show = useRef(() => {
    setIsSplashEnabledOnTable(true)
  }).current

  const hide = useRef(() => {
    setIsSplashEnabledOnTable(false)
  }).current

  useImperativeHandle(ref, () => ({
    show,
    hide,
    reset: (): void => splashThePotRef.current?.reset(),
    showSplashAnimation: (params, animate): void => splashThePotRef.current?.showSplashAnimation(params, animate),
    showSplashWinnerAnimation: (params): void => splashThePotRef.current?.showSplashWinnerAnimation(params)
  }))

  if (!isSplashEnabledOnTable) {
    return null
  }

  return (
    <BlockSplashThePotComponent
      ref={splashThePotRef}
      table={table}
      points={points}
      blocksNotInitialized={blocksNotInitialized}
      sharedComponents={sharedComponents}
    />
  )
})
