import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { CustomImage, CustomText } from '../../components'
import { Config, HandHistory } from '../../typings'
import { Device, images } from '../../utils'
import { useGameBlocks, useGameEvents, useGamePoints } from './hooks/import'
import { useGameControls } from './hooks/import/use-game-controls'
import { setConfig, validateHandHistory } from './utils'

import { styles } from './replayer.styles'
import { ShareButton } from '../../components/share-button'

type ActionType = 'backward' | 'forward' | 'play' | 'pause'

interface ReplayerProps {
  style?: ViewStyleType
  disableNext?: boolean
  disablePrev?: boolean
  onPreviousPress?: () => void
  onNextPress?: () => void
  handDetails: HandHistory
  config?: Config
  controlsVisible?: boolean
  gameNameType?: string
  onRoundPress?: (name: string) => void
  onActionPress?: (name: ActionType) => void
  sharingEnabled?: boolean
}

const AnimationDuration = 400

export const PokerTableReplayer: React.FC<ReplayerProps> = (props) => {
  const { handDetails, config } = props

  if (!validateHandHistory(handDetails)) {
    throw Error('Invalid Hand Details')
  }

  useEffect(() => {
    setConfig(config)
  }, [config])

  return <Replayer {...props} />
}

const HIT_SLOP = { top: 10, right: 10, bottom: 10, left: 10 }
const ActiveOpacity = 0.7

const Replayer: React.FC<ReplayerProps> = (props) => {
  const {
    disableNext = true,
    disablePrev = true,
    onNextPress,
    onPreviousPress,
    handDetails,
    controlsVisible = true,
    style,
    gameNameType,
    onRoundPress,
    onActionPress,
    sharingEnabled
  } = props
  const flatListRef = useRef<any>(undefined)
  const [tableInitialised, setTableInitialised] = useState(false)

  const handleEvent = useCallback((event: string, params: any, animate: boolean) => {
    events.handleMain(event, params, animate)
  }, [])

  const controls = useGameControls({ eventHandler: handleEvent, handDetails, tableInitialised })
  const { currentFlopIndex, flopList, controller, disableNextAction, disablePrevAction, playing } = controls

  const numberOfSeats = gameNameType === 'AOF' ? 4 : handDetails.roomProperty.numberOfSeats

  const points = useGamePoints(numberOfSeats)
  const blocks = useGameBlocks(points, handDetails.roomProperty.gameNumberOfCards, tableInitialised)
  const events = useGameEvents(points, blocks, controller)

  const translateY = useSharedValue(Device.controlerHeight, true)

  const onScrollToIndexFailed = (error: { averageItemLength: number; index: number }) => {
    flatListRef.current?.scrollToOffset({ offset: error.averageItemLength * error.index, animated: true })
    setTimeout(() => {
      if (flopList.length && flatListRef.current) {
        flatListRef.current.scrollToIndex({ index: error.index, animated: true })
      }
    }, 100)
  }

  useEffect(() => {
    setTimeout(() => setTableInitialised(true), 50)
  }, [])

  useEffect(() => {
    if (currentFlopIndex >= 0 && currentFlopIndex < flopList.length) {
      flatListRef.current?.scrollToIndex?.({ animated: true, index: currentFlopIndex })
    }
  }, [currentFlopIndex])

  useEffect(() => {
    if (tableInitialised) {
      cancelAnimation(translateY)
      controlsVisible ? showControls() : hideControls()
    }
  }, [controlsVisible])

  useEffect(() => {
    // post table initialisation show controls after 300ms
    if (tableInitialised) {
      setTimeout(() => {
        controlsVisible && showControls()
      }, 300)
    }
  }, [tableInitialised])

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(translateY.value, [0, Device.controlerHeight / 2, Device.controlerHeight], [1, 0, 0])
    return {
      transform: [{ translateY: translateY.value }],
      opacity,
    }
  }, [translateY])

  function showControls() {
    translateY.value = withTiming(0, { duration: AnimationDuration })
  }

  function hideControls() {
    translateY.value = withTiming(Device.controlerHeight, { duration: AnimationDuration })
  }

  function handleRoundPress(index: number) {
    if(index < currentFlopIndex && index){
      controller.playFlop(0)
    }
    onRoundPress?.(flopList[index])
    controller.playFlop(index)
  }

  function handlePrevActionPress() {
    onActionPress?.('backward')
    controller.playPrevAction()
  }

  function handleNextActionPress() {
    onActionPress?.('forward')
    controller.playNextAction()
  }

  function togglePlay() {
    onActionPress?.(playing ? 'pause' : 'play')
    controller.togglePlay()
  }

  function renderRound({ item, index }) {
    const isSelected = index === currentFlopIndex
    return (
      <TouchableOpacity
        key={item}
        style={[styles.FlopContainer, isSelected && styles.FlopContainerSelected]}
        activeOpacity={ActiveOpacity}
        onPress={() => handleRoundPress(index)}
      >
        <CustomText style={styles.FlopText}>{item}</CustomText>
      </TouchableOpacity>
    )
  }

  function getTableImage() {
    switch (gameNameType) {
      case 'AOF':
        return images['image_aof_1']
      case 'ZOOM':
        return images['image_zoom_1']
      default:
        return images['image_desk_1']
    }
  }

  return (
    <View style={[styles.Container, style]}>
      <View style={styles.TableContainer}>
        <View style={styles.TableBackground}>
          <CustomImage source={getTableImage()} style={styles.TableBackground} resizeMode={'contain'} />
          {blocks.renderBlocks()}
        </View>
      </View>
      <Animated.View style={[styles.ControlsContainer, animatedStyle]}>
        {sharingEnabled && <ShareButton gameNameType={gameNameType} handDetails={handDetails} handlePause={togglePlay} isPlaying={playing} />}
        <TouchableOpacity activeOpacity={1}>
          <View style={styles.TopContainer}>
            <TouchableOpacity onPress={onPreviousPress} activeOpacity={ActiveOpacity} hitSlop={HIT_SLOP} disabled={disablePrev}>
              <CustomImage source={images['previous']} style={[styles.IconBack, disablePrev && styles.IconDisabled]} />
            </TouchableOpacity>
            <TouchableOpacity
              delayPressIn={2000}
              onPress={handlePrevActionPress}
              activeOpacity={ActiveOpacity}
              hitSlop={HIT_SLOP}
              disabled={disablePrevAction}
            >
              <CustomImage source={images['backward']} style={[styles.Icon, disablePrevAction && styles.IconDisabled]} />
            </TouchableOpacity>
            <View style={styles.IconPlayPlaceholder} />
            <TouchableOpacity onPress={handleNextActionPress} activeOpacity={ActiveOpacity} hitSlop={HIT_SLOP} disabled={disableNextAction}>
              <CustomImage source={images['forward']} style={[styles.Icon, disableNextAction && styles.IconDisabled]} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onNextPress} activeOpacity={ActiveOpacity} hitSlop={HIT_SLOP} disabled={disableNext}>
              <CustomImage source={images['next']} style={[styles.IconNext, disableNext && styles.IconDisabled]} />
            </TouchableOpacity>
          </View>
          <View style={styles.IconPlayContainer}>
            <TouchableOpacity style={styles.IconPlayButton} activeOpacity={0.7} onPress={togglePlay}>
              <CustomImage source={images[playing ? 'pause' : 'play']} style={!playing ? styles.IconPlay : styles.IconPause} />
            </TouchableOpacity>
          </View>
          <View style={styles.BottomContainer}>
            <FlatList
              ref={flatListRef}
              contentContainerStyle={styles.BottomContainerFlatList}
              data={flopList}
              renderItem={renderRound}
              horizontal
              showsHorizontalScrollIndicator={false}
              onScrollToIndexFailed={onScrollToIndexFailed}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  )
}
