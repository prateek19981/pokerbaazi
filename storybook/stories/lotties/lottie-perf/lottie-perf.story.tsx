import React, { memo, useEffect, useRef, useState, useMemo, JSX } from 'react'
import { View } from 'react-native'
import DropDownPicker from 'react-native-dropdown-picker'

import { Lotties } from '@assets'
import { CustomLottieView, CustomLottieViewRef, CustomButton, CustomText } from '@components'

import { Story, UseCase } from '../../../views'

import { styles } from './lottie-perf.styles'

type LottieItem = {
  label: string
  value: string
}

type LottieProps  = {
  lottieKey: string
  lottiePlay: number
  lottieLoop: boolean
  lottieDefault: boolean
  lottieSpeed: number
  handlePlay: () => void
}

type arrowInputProps  = {
  increaseFnx: () => void
  decreaseFnx: () => void
  label: string
  value: number
}

const getLottieList = (): LottieItem[] => Object.keys(Lotties).map(lottie => ({ label: lottie, value: lottie }))

const ArrowInput = (props: arrowInputProps): JSX.Element => {
  const { decreaseFnx, increaseFnx, label, value } = props
  return (
    <View style={styles.ArrowButtonWrapper}>
      <View>
        <CustomText>{label}</CustomText>
      </View>
      <View style={styles.ArrowButtonContainer}>
        <CustomButton
          type={'solid'}
          title={'-'}
          disabled={value <= 0}
          onPress={decreaseFnx}
          titleStyle={styles.ButtonTitle}
          style={[styles.ArrowButton, styles.ArrowButtonSmall]}
        />
        <CustomText style={styles.ElementsCountText}>{value}</CustomText>
        <CustomButton
          type={'solid'}
          onPress={increaseFnx}
          title={'+'}
          titleStyle={styles.ButtonTitle}
          style={[styles.ArrowButton, styles.ArrowButtonSmall]}
        />
      </View>
    </View>
  )
}

const Lottie = memo((props: LottieProps) => {
  const { lottieKey, lottieDefault, lottiePlay, lottieSpeed, lottieLoop } = props

  const lottieRef = useRef<CustomLottieViewRef>(null)

  useEffect(() => {
    if (lottiePlay === 1) {
      lottieRef.current?.play(undefined, undefined, lottieSpeed)
    } else {
      lottieRef.current?.pause()
    }
  }, [lottiePlay])

  useEffect(() => {

    const resetFunction = async (): Promise<void> => {
      lottieRef.current?.reset()
      if (lottiePlay === 1) {
        setTimeout(() => {
          lottieRef.current?.play()
        }, 10)
      }
    }

    resetFunction()
  }, [lottieDefault])

  return <CustomLottieView source={Lotties[lottieKey]} style={styles.LottieStyle} ref={lottieRef} loop={lottieLoop} />
})

const DropDown = ({lottieKey, setLottieKey}): JSX.Element => {

  const lottieItems: LottieItem[] = useMemo(() => getLottieList(), [])

  const [open, setOpen] = useState<boolean>(false)
  const [items, setItems] = useState<LottieItem[]>(lottieItems)

  return (
    <DropDownPicker
      open={open}
      value={lottieKey}
      items={items}
      setOpen={setOpen}
      setValue={setLottieKey}
      setItems={setItems}
      searchable={true}
    />
  )
}

export const LottiePerf = (): JSX.Element => {
  const [lottieKey, setLottieKey] = useState<string>('Timer')
  const [occurrence, setOccurrence] = useState<number>(1)
  const [render, setRender] = useState<boolean>(true)
  const [onLoop, setOnLoop] = useState<boolean>(true)
  const [play, setPlay] = useState<number>(0)
  const [speed, setSpeed] = useState<number>(1)
  const [defaultLottie, setDefaultLottie] = useState<boolean>(true)
  const [list, updateList] = useState<Array<string>>([])

  const initializeOccurrence = (): void => {
    const lotties: string[] = []
    for (let lottie: number = 0; lottie < occurrence; lottie++) {
      lotties.push(lottie.toString())
    }
    updateList([...lotties])
  }

  const handlePlay = (): void => {
    if (play === 0 && render) setPlay(1)
    else if (play === 0 && !render) setPlay(2)
    else setPlay(0)
  }
  const handleDefault = (): void => {
    setDefaultLottie(!defaultLottie)
  }
  const handleLoop = (): void => {
    setOnLoop(!onLoop)
    handleDefault()
  }
  const handleRender = (): void => {
    if (render && play === 1) {
      setPlay(2)
    }
    setRender(!render)
  }
  const increaseSpeed = (): void => {
    setSpeed(Number(parseFloat((speed + 0.1).toString()).toFixed(2)))
    setPlay(0)
  }
  const decreaseSpeed = (): void => {
    setSpeed(Number(parseFloat((speed - 0.1).toString()).toFixed(2)))
    setPlay(0)
  }
  const increaseOccurrence = (): void => {
    setOccurrence(occurrence + 1)
    setPlay(0)
  }
  const decreaseOccurrence = (): void => {
    setOccurrence(occurrence - 1)
    setPlay(0)
  }

  useEffect((): void => {
    initializeOccurrence()
  }, [occurrence])

  useEffect((): void => {
    if (play === 2 && render) {
      setPlay(1)
    }
  }, [render])

  return (
    <Story isScrollable={false}>
      <UseCase text="Lotties Performace">
        <View>
          <View style={styles.ButtonContainer}>
            <CustomButton
              type={'solid'}
              title={play ? 'pause' : 'play'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={handlePlay}
            />
            <CustomButton
              type={'solid'}
              title={onLoop ? 'Loop On' : 'Loop Off'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={handleLoop}
            />
            <CustomButton
              type={'solid'}
              title={render ? 'Render On' : 'Render Off'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={handleRender}
            />
            <CustomButton
              type={'solid'}
              title={'Default'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={handleDefault}
            />
            <ArrowInput decreaseFnx={decreaseSpeed} increaseFnx={increaseSpeed} label={'Speed'} value={speed} />
            <ArrowInput
              decreaseFnx={decreaseOccurrence}
              increaseFnx={increaseOccurrence}
              label={'Number of Occurrence'}
              value={occurrence}
            />

            <DropDown lottieKey={lottieKey} setLottieKey={setLottieKey} />
          </View>
          <View style={styles.LottieWrapperContainer}>
            {render && (
              <View style={styles.LottieContainer}>
                {list.map((e) => (
                  <Lottie
                    lottieKey={lottieKey}
                    key={e}
                    lottiePlay={play}
                    lottieLoop={onLoop}
                    lottieDefault={defaultLottie}
                    lottieSpeed={speed}
                    handlePlay={handlePlay}
                  />
                ))}
              </View>
            )}
          </View>
        </View>
      </UseCase>
    </Story>
  )
}
