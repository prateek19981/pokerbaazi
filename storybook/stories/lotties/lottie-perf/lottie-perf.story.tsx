import React, { memo, useEffect, useRef, useState, useMemo } from 'react'

import { Story, UseCase } from '../../../views'
import { styles } from './lottie-perf.styles'
import { View, Text } from 'react-native'
import { Lotties } from '@assets'
import { CustomLottieView, CustomLottieViewRef, CustomButton, CustomText } from '@components'
import DropDownPicker from 'react-native-dropdown-picker'

const getLottieList = (): any => {
  const lotties: string[] = Object.keys(Lotties)
  const lottieList: object[] = []

  for (let lottie: number = 0; lottie < lotties.length; lottie++) {
    lottieList.push({ label: lotties[lottie], value: lotties[lottie] })
  }
  return lottieList
}

interface LottieProps {
  lottieKey: any
  lottiePlay: number
  lottieLoop: boolean
  lottieDefault: boolean
  lottieSpeed: number
  handlePlay: () => void
}

interface arrowInputProps {
  increaseFnx: () => void
  decreaseFnx: () => void
  label: string
  value: number
}
const ArrowInput = (props: arrowInputProps) => {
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
  const { lottieKey, lottieDefault, lottiePlay, lottieSpeed, lottieLoop, handlePlay } = props

  const lottieRef = useRef<CustomLottieViewRef>(null)

  useEffect(() => {
    if (lottiePlay === 1) {
      lottieRef.current?.play(undefined, undefined, lottieSpeed)
    } else {
      lottieRef.current?.pause()
    }
  }, [lottiePlay])

  const resetFunction = async () => {
    lottieRef.current?.reset()
    if (lottiePlay === 1) {
      setTimeout(() => {
        lottieRef.current?.play()
      }, 10)
    }
  }

  useEffect(() => {
    resetFunction()
  }, [lottieDefault])

  return <CustomLottieView source={Lotties[lottieKey]} style={styles.LottieStyle} ref={lottieRef} loop={lottieLoop} />
})

export const LottiePerf = () => {
  const [lottieKey, setLottieKey] = useState<any>('Timer')
  const [occurrence, setOccurrence] = useState<number>(1)
  const [render, setRender] = useState<boolean>(true)
  const [onLoop, setOnLoop] = useState<boolean>(true)
  const [play, setPlay] = useState<number>(0)
  const [speed, setSpeed] = useState<number>(1)
  const [defaultLottie, setDefaultLottie] = useState<boolean>(true)
  const [list, updateList] = useState<Array<string>>([])

  const initializeOccurrence = () => {
    const lotties: string[] = []
    for (let lottie: number = 0; lottie < occurrence; lottie++) {
      lotties.push(lottie.toString())
    }
    updateList([...lotties])
  }

  const lottieItems: object[] = useMemo(() => getLottieList(), [])

  const DropDown = () => {
    const [open, setOpen] = useState<boolean>(false)
    const [items, setItems] = useState<Array<any>>(lottieItems)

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

  const handlePlay = () => {
    if (play === 0 && render === true) setPlay(1)
    else if (play === 0 && render === false) setPlay(2)
    else setPlay(0)
  }
  const handleLoop = () => {
    setOnLoop(!onLoop)
    handleDefault()
  }
  const handleRender = () => {
    if (render && play === 1) {
      setPlay(2)
    }
    setRender(!render)
  }
  const handleDefault = () => {
    setDefaultLottie(!defaultLottie)
  }
  const increaseSpeed = () => {
    setSpeed(Number(parseFloat((speed + 0.1).toString()).toFixed(2)))
    setPlay(0)
  }
  const decreaseSpeed = () => {
    setSpeed(Number(parseFloat((speed - 0.1).toString()).toFixed(2)))
    setPlay(0)
  }
  const increaseOccurrence = () => {
    setOccurrence(occurrence + 1)
    setPlay(0)
  }
  const decreaseOccurrence = () => {
    setOccurrence(occurrence - 1)
    setPlay(0)
  }

  useEffect(() => {
    initializeOccurrence()
  }, [occurrence])

  useEffect(() => {
    if (play === 2 && render === true) {
      setPlay(1)
    }
  }, [render])

  const PageComponent = () => {
    return (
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

            <DropDown />
          </View>
          <View style={styles.LottieWrapperContainer}>
            {render && (
              <View style={styles.LottieContainer}>
                {list.map((e) => {
                  return (
                    <Lottie
                      lottieKey={lottieKey}
                      key={e}
                      lottiePlay={play}
                      lottieLoop={onLoop}
                      lottieDefault={defaultLottie}
                      lottieSpeed={speed}
                      handlePlay={handlePlay}
                    />
                  )
                })}
              </View>
            )}
          </View>
        </View>
      </UseCase>
    )
  }
  return <Story renderNonScrollableChildren={PageComponent}></Story>
}
