import React, { memo, useCallback, useMemo, useRef, useState } from 'react'
import { makeStyles } from './lottie-json.styles'
import { View } from 'react-native'
import { Lotties } from '@assets'
import { CustomFastText, CustomFlashList, CustomLottieView, CustomLottieViewRef, CustomTouchableOpacity, Switch } from '@components'
import { colors, darkColors } from '@theme'

interface ILottieItem {
  source: any
  name: string
}

interface LottieProps {
  lottieItem: ILottieItem
  isDark: boolean
}

const LottieComponent = (props: LottieProps) => {

  const { lottieItem, isDark } = props

  const styles = useMemo(() => {
    return makeStyles(isDark ? darkColors : colors)
  }, [isDark])

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const [loop, setLoop] = useState<boolean>(false)

  const onPlay = useRef(() => {
    lottieRef.current?.play()
  }).current

  const onPause = useRef(() => {
    lottieRef.current?.pause()
  }).current

  const onReset = useRef(() => {
    lottieRef.current?.reset()
  }).current

  const onLoop = useCallback(() => {
    setLoop(!loop)
  }, [loop])

  return (
    <View style={styles.LottieContainer}>
      <View style={styles.LottieTextContainer}>
        <CustomLottieView
          source={lottieItem.source}
          style={styles.LottieStyle}
          ref={lottieRef}
          loop={loop}
        />
        <CustomFastText style={styles.LottieName}>{lottieItem.name}</CustomFastText>
      </View>
      <View style={styles.ControlsContainer}>
        <CustomTouchableOpacity style={styles.Control} onPress={onPlay}>
          <CustomFastText style={styles.ControlText}>PLAY</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Control} onPress={onPause}>
          <CustomFastText style={styles.ControlText}>PAUSE</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Control} onPress={onReset}>
          <CustomFastText style={styles.ControlText}>RESET</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Control} onPress={onLoop}>
          <CustomFastText style={styles.ControlText}>{`LOOP: ${loop}`}</CustomFastText>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

const Lottie = memo(LottieComponent, (prevProps, nextProps) => prevProps.isDark === nextProps.isDark)
export const LottieStory = () => {

  const [isDark, setIsDark] = useState(false)
  const styles = makeStyles(isDark ? darkColors : colors)

  const allLotties: ILottieItem[] = useMemo(() => {
    return Object.keys(Lotties).map(key => {
      return ({ source: Lotties[key], name: key })
    })
  }, [])

  const onToggleDarkMode = useCallback((value) => {
    setIsDark(value)
  }, [isDark])

  const renderItem = useCallback(({ item }) => {
    return <Lottie lottieItem={item} isDark={isDark} />
  }, [isDark])

  return (
    <View style={styles.Container}>
      <View style={styles.SwitchContainer}>
        <CustomFastText style={styles.DarkModeText}>Dark Mode</CustomFastText>
        <Switch value={isDark} onValueChange={onToggleDarkMode} />
      </View>
      <CustomFlashList
        data={allLotties}
        renderItem={renderItem}
        keyExtractor={(item: ILottieItem) => `${item.name}`}
        contentContainerStyle={styles.ListContainer}
        estimatedItemSize={200}
        extraData={isDark}
      />
    </View>
  )
}
