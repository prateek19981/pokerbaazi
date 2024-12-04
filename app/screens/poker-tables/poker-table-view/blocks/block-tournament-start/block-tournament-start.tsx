import { getOFCFantasyCountImage, Lotties, OFCFantasyLetters, OFCFantasyLettersType } from '@assets'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomLottieView } from '@components'
import { colors } from '@theme'
import { SoundType } from '@utils'
import React, { FC, ForwardedRef, forwardRef, JSX, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { FadeOut, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { DURATION_BLOCKS } from '../../poker-table-view.config.ts'
import { styles } from './block-tournament-start.styles.ts'

const ContainerColors: string[] = [colors.palette.transparent, colors.palette.black75, colors.palette.transparent]

// TODO: Change below params when animation when it comes from design team
const CustomAnimationTime: number = 5
const CustomAnimationSoundNormal: SoundType = 'allinVoice'
const CustomAnimationSoundFinalTable: SoundType = 'foldVoice'
const TournamentStartTextNormal: string = 'Tournament Starts In'
const TournamentStartTextFinalTable: string = 'Final Table Starts In'

interface ITournamentStartTextComponentProps {
  startText: string
}

const TournamentStartTextComponent: FC<ITournamentStartTextComponentProps> = memo((props) => (
  <CustomLinearGradient style={styles.TournamentStartsContainer} colors={ContainerColors} useAngle={true} angle={90}>
    <CustomFastText style={styles.TournamentStartsInText}>{props.startText}</CustomFastText>
  </CustomLinearGradient>
))

interface ICustomAnimationComponent {
  customAnimation: 0 | 1 | 2
}

const CustomAnimationComponent: FC<ICustomAnimationComponent> = memo((props) => {
  const { customAnimation } = props

  if (!customAnimation) {
    return null
  }

  // TODO: Change Lottie animation when it comes from design team

  return (
    <CustomLottieView
      source={customAnimation === 1 ? Lotties.Emoji104 : Lotties.Emoji110}
      style={styles.CustomAnimationContainer}
      autoPlay={true}
      loop={false}
    />
  )
})

interface IDigitComponent {
  digit: number
}

const DigitComponent: FC<IDigitComponent> = (props) => {
  const { digit } = props
  const timeline = useSharedValue(0, true)

  const digitContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(timeline.value, [0, 1], [4, 1])
    const opacity = interpolate(timeline.value, [0, 0.5, 1], [0, 1, 1])
    return {
      opacity,
      transform: [{ perspective: 400 }, { scale }]
    }
  })

  useEffect(() => {
    timeline.value = 0
    timeline.value = withTiming(1, { duration: 300 })
  }, [])

  if (digit >= 1) {
    const digitChars = String(digit).split('')
    if (digitChars && digitChars.length && digitChars[0]) {
      const charImages: JSX.Element[] = []
      digitChars.forEach((char, index) => {
        if (char && OFCFantasyLetters.includes(char as OFCFantasyLettersType)) {
          charImages.push(
            <CustomImage
              key={`tournament-start-digit-${digit}-char-${char}-index-${index}`}
              source={getOFCFantasyCountImage(char as OFCFantasyLettersType)}
              style={[styles.DigitChar, index > 0 ? styles.DigitCharOthers : undefined]}
              resizeMode={'contain'}
            />
          )
        }
      })
      if (charImages.length) {
        return (
          <Reanimated.View style={[styles.DigitContainer, digitContainerStyle]} exiting={FadeOut}>
            {charImages}
          </Reanimated.View>
        )
      }
    }
  }
  return null
}

export interface BlockTournamentStartRef {
  show: (time: number, isFinalTable: boolean, play: (soundName: SoundType, force?: boolean) => Promise<void>, animate: boolean) => void
  hide: () => void
}

const BlockTournamentStartComponent = forwardRef((_props, ref: ForwardedRef<BlockTournamentStartRef>) => {
  const [countdownTime, setCountdownTime] = useState<number>(0)
  const [customAnimation, setCustomAnimation] = useState<0 | 1 | 2>(0)
  const [tournamentStartText, setTournamentStartText] = useState<string>('')

  const timeoutRef = useRef<Timeout>(null)

  const resetTimeout = useRef(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  const show = useRef((time: number, isFinalTable: boolean, play: (soundName: SoundType, force?: boolean) => Promise<void>, animate: boolean) => {
    if (animate) {
      setTournamentStartText(isFinalTable ? TournamentStartTextFinalTable : TournamentStartTextNormal)
      if (time === CustomAnimationTime) {
        setCustomAnimation(isFinalTable ? 2 : 1)
        play(isFinalTable ? CustomAnimationSoundFinalTable : CustomAnimationSoundNormal)
      }
      resetTimeout()
      setCountdownTime(time)
      timeoutRef.current = setTimeout(() => {
        setCountdownTime(0)
      }, DURATION_BLOCKS.TOURNAMENT_START_HIDE)
    }
  }).current

  const hide = useRef(() => {
    setCountdownTime(0)
    setCustomAnimation(0)
    setTournamentStartText('')
    resetTimeout()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  useEffect(() => (): void => {
    resetTimeout()
  }, [])

  return (
    <>
      {customAnimation ? <CustomAnimationComponent customAnimation={customAnimation} /> : null}
      {tournamentStartText ? <TournamentStartTextComponent startText={tournamentStartText} /> : null}
      {countdownTime ? <DigitComponent digit={countdownTime} /> : null}
    </>
  )
})

export const BlockTournamentStart = memo(BlockTournamentStartComponent)
