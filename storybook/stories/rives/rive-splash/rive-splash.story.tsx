import { CustomFastText, CustomTextInput, CustomTouchableOpacity, Switch } from '@components'
import { colors } from '@theme'
import { addCommasToNumber } from '@utils'
import React, { JSX, useCallback, useRef, useState } from 'react'
import { View } from 'react-native'

import { Story, UseCase } from '../../../views'
import { styles } from './rive-splash.styles'

// const SplashArtboardName = 'Splash_the_pot'
const SplashStateMachineName = 'State Machine 1'

enum SplashInputNames {
  Normal = 'Normal',
  Mega = 'Mega',
  MegaSpade = 'Mega_Spade',
  Reset = 'Reset'
}

// enum SplashInputStates {
//   Idle = 'Idle',
//   EndState = 'End State'
// }

const BIG_BLIND = 100

const getInputName = (dropAmount: number, isMegaSplash: boolean, gameBigBlind: number): SplashInputNames => {
  if (isMegaSplash) {
    const dropAmountInBB = String(Math.floor(dropAmount / (gameBigBlind || 1)))
    if (dropAmountInBB.length < 4) {
      return SplashInputNames.MegaSpade
    } else {
      return SplashInputNames.Mega
    }
  } else {
    return SplashInputNames.Normal
  }
}

export const RiveSplash = (): JSX.Element => {

  const riveRef = useRef<ObjectTypeWithFunction>(null)

  const [dropAmount, setDropAmount] = useState<number>(2000)
  const [isMegaSplash, setIsMegaSplash] = useState<boolean>(false)
  const isAnimationStarted = useRef<boolean>(false)

  const reset = useRef((): void => {
    console.log('SplashThePotAnimationRive ==> reset')
    isAnimationStarted.current = false
    riveRef.current?.fireState(SplashStateMachineName, SplashInputNames.Reset)
    riveRef.current?.stop()
  }).current

  const playAnimation = useCallback(() => {

    // Temp for StoryBook
    reset()

    if (!dropAmount) {
      return
    }

    console.log('SplashThePotAnimationRive playAnimation 1', isAnimationStarted.current)
    if (!isAnimationStarted.current) {
      console.log('SplashThePotAnimationRive playAnimation 1.5 setInputState before', isAnimationStarted.current)
      const inputName = getInputName(dropAmount, isMegaSplash, BIG_BLIND)
      // AudioPlayer.playSound(isMegaSplash ? 'splashMegaRive' : 'splashNormalRive', true)
      riveRef.current?.play()
      riveRef.current?.fireState(SplashStateMachineName, inputName)
      console.log('SplashThePotAnimationRive playAnimation 1.5 setInputState after', isAnimationStarted.current)
      isAnimationStarted.current = true
    }
    console.log('SplashThePotAnimationRive playAnimation 2', dropAmount, isMegaSplash)

    // onSplashAnimationStarted()

    const splashAmount = addCommasToNumber(dropAmount)

    if (isMegaSplash) {
      const splashAmountInBB = String(Math.floor(dropAmount / BIG_BLIND))
      const splashAmountInBBLength = splashAmountInBB.length
      if (splashAmountInBBLength > 3) {
        riveRef.current?.setTextRunValue('T - 2', `${splashAmountInBB[splashAmountInBBLength - 4] || '0'}\n`)
        riveRef.current?.setTextRunValue('T - 3', `${parseInt(splashAmountInBB[splashAmountInBBLength - 4] || '0') + 1}\n`)
      }

      riveRef.current?.setTextRunValue('H1 - 0', `${splashAmountInBB[splashAmountInBBLength - 3] || '0'}\n`)
      riveRef.current?.setTextRunValue('tens1 - 0', `${splashAmountInBB[splashAmountInBBLength - 2] || '0'}\n`)
      riveRef.current?.setTextRunValue('One1 - 0', `${splashAmountInBB[splashAmountInBBLength - 1] || '0'}\n`)
      riveRef.current?.setTextRunValue('amount', splashAmount)
    } else {
      riveRef.current?.setTextRunValue('amount', `${splashAmount}`)
    }
  }, [dropAmount, isMegaSplash, reset])

  // const onStateChanged = useRef((_, state) => {
  //   console.log('SplashThePotAnimationRive onStateChanged', _, state)
  //   if (state === SplashInputStates.EndState) {
  //     isAnimationStarted.current = false
  //     // onAnimationFinished()
  //     reset()
  //   }
  // }).current

  console.log({dropAmount, isMegaSplash})

  return (
    <>
      <Story isScrollable={true}>
        <UseCase text="Splash The Pot Rive">
          <View>
            <View style={styles.InputContainer}>
              <CustomTextInput
                placeholder={'Enter Drop Amount'}
                placeholderTextColor={colors.palette.blue77}
                keyboardType={'number-pad'}
                onChangeText={(text) => setDropAmount(Number(text))}
                style={styles.DropAmountText}
              />
              <Switch value={isMegaSplash} onValueChange={(value) => setIsMegaSplash(value)} />
            </View>
            <View style={styles.ControlContainer}>
              <CustomTouchableOpacity style={styles.ControlButton} onPress={playAnimation}>
                <CustomFastText style={styles.ControlText}>Play</CustomFastText>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.ControlButton} onPress={reset}>
                <CustomFastText style={styles.ControlText}>Reset</CustomFastText>
              </CustomTouchableOpacity>
            </View>
          </View>
        </UseCase>
      </Story>
      <View style={styles.SplashAnimationContainer} pointerEvents={'none'}>
        {/*<CustomRiveView*/}
        {/*  ref={riveRef}*/}
        {/*  style={styles.SplashRive}*/}
        {/*  resourceName={Rives.SlashThePot}*/}
        {/*  artboardName={SplashArtboardName}*/}
        {/*  onStateChanged={onStateChanged}*/}
        {/*  fit={Fit.Contain}*/}
        {/*  autoplay={false}*/}
        {/*/>*/}
      </View>
    </>
  )
}
