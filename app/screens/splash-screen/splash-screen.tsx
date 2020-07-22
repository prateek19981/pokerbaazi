import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Image, Text, View, Animated, TouchableOpacity } from 'react-native'
import { useStores } from '../../models/root-store'
import * as storage from '../../utils/storage'
import { color, styles } from './splash-screen.styles'
import CertifiedRNGIcon from './assets/certified_rng.svg'
import FastWithdrawalIcon from './assets/fast_withdrawals.svg'
import CleanGamePlayIcon from './assets/clean_gameplay.svg'
import SecureAppIcon from './assets/secure_app.svg'
import testID from '../../utils/get-test-id'
import BootSplash from 'react-native-bootsplash'
import * as Progress from 'react-native-progress'
import { Carousel } from './components/carousel'
import env from '../../config/env'
import { Updater } from '../../services/updater'

const logo = require('./assets/logo.png')
const USER_SESSION_ID = "USER_SESSION_ID"

const update = new Updater({
  apk: {
    enabled: env.CHECK_UPDATES_APK,
    url: `${env.UPDATE_APK_URL}?time=${new Date().getTime()}`,
  },
  ipa: {
    enabled: env.CHECK_UPDATES_IPA,
    url: `${env.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
  },
  app: {
    enabled: env.CHECK_UPDATES_APP,
  },
})
export const SplashScreen: React.FunctionComponent = observer((props) => {
  const { loginStore } = useStores()
  const [hasMount, setHasMount] = useState<boolean>(false)
  const [visible, setVisible] = useState<boolean>(true)
  const [progress, setProgress] = useState<number>(0)
  const [promo, setPpromo] = useState<string[]>([])

  const { current: slideFirst } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: slideConfirm } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: slideProgress } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: slideEnd } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: slideNext } = useRef<Animated.Value>(new Animated.Value(0))
  const [slideConfirmTarget, targetConfirm] = useState<boolean>(false)
  const [autoplay, setAutoplay] = useState<boolean>(false)

  const duration = 500
  const inputRange = [0, 1]
  const useNativeDriver = true
  const to = { useNativeDriver, duration, toValue: 1 }
  const from = { useNativeDriver, duration, toValue: 0 }

  const transform = [
    {
      translateY: slideFirst.interpolate({ inputRange, outputRange: [0, -styles.paddingTop] }),
    },
    {
      scale: slideFirst.interpolate({ inputRange, outputRange: [1, 0.8] }),
    },
  ]
  const hasUpdate = slideFirst.interpolate({ inputRange, outputRange: [0, 1] })
  const hasConfirm = slideConfirm.interpolate({ inputRange, outputRange: [0, 1] })
  const hasNext = slideNext.interpolate({ inputRange, outputRange: [1, 0] })

  const hasProgress = slideProgress.interpolate({ inputRange, outputRange: [0, 1] })
  const scaleX = slideProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.0001, 1],
  })

  const animNext = async () => {
    try {
      const userInfo = await storage.load(USER_SESSION_ID)
      if (!userInfo) {
        Animated.timing(slideNext, to).start(status => status.finished && setVisible(false))
        props.onEndAnimation(false)
      } else {
        await loginStore.checkSession({ userId: userInfo.userId, sessionId: userInfo.sessionId}, userInfo)
        if (loginStore.alreadyLogin) {
          props.onEndAnimation(true)
        }
        setTimeout(() => Animated.timing(slideNext, to).start(status => status.finished && setVisible(false)), 300) // time to load navigation state
      }
    } catch(err) {
      props.onEndAnimation(false)
      Animated.timing(slideNext, to).start(status => status.finished && setVisible(false))
    }
  }

  const buttonConfirm = async () => {
    if (update.isDownload) {
      await update.download()
    } else {
      await update.install()
    }
  }

  const renderButton = (text = 'Text', onPress = () => null, style = {}) => (
    <TouchableOpacity style={[styles.Button, style]} onPress={onPress}>
      <View style={styles.ButtonContainer}>
        <Text style={styles.ButtonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  )

  const mount = async () => {
    BootSplash.hide()
    await update.checkForUpdate()
    if (update.isUpdate) {
      setPpromo(update.promo)
      if (update.isForce) {
        buttonConfirm()
      }
      Animated.timing(slideFirst, to).start()
      if (!update.isForce) {
        targetConfirm(true)
        Animated.timing(slideConfirm, to).start()
      }
    } else {
      setTimeout(animNext, (env.IS_TESTING && 5000) || 0)
    }
  }

  useEffect(() => {
    hasMount && mount()
  }, [hasMount])

  update.on('skip', () => animNext())
  update.on('error', () => animNext())
  update.on('download-start', async () => {
    const anim = []
    setAutoplay(true)
    if (slideConfirmTarget) {
      targetConfirm(false)
      anim.push(Animated.timing(slideEnd, from))
      anim.push(Animated.timing(slideConfirm, from))
    }
    Animated.sequence(anim.concat([Animated.timing(slideProgress, to)])).start()
  })
  update.on('download-end', () => {
    Animated.sequence([Animated.timing(slideProgress, from), Animated.timing(slideEnd, to)]).start(
      status => status.finished && setAutoplay(false),
    )
  })
  update.on('download-progress', number => setProgress(number))

  return !visible ? null : (
    <Animated.View style={[styles.Wrapper, { opacity: hasNext }]}>
      <Animated.View style={[styles.BGContainer, { opacity: hasUpdate }]}>
        <Image style={styles.BGImage} source={require('./assets/bg.png')} />
      </Animated.View>
      <View style={styles.Container}>
        <Animated.Image
          {...testID('logo-splash-screen')}
          source={logo}
          fadeDuration={0}
          onLoadEnd={() => setHasMount(true)}
          style={[styles.Logo, { transform }]}
        />

        <Animated.View style={[styles.Title, { opacity: hasUpdate }]}>
          <Text style={styles.logoText}>PokerBaazi.com</Text>
          <Text style={styles.logoSuperscriptText}>TM</Text>
        </Animated.View>
        <Carousel
          autoplay={autoplay}
          data={promo}
          style={[styles.Carousel, { opacity: hasProgress }]}
        />

        <Animated.View
          style={[
            styles.Progress,
            {
              transform: [{ scaleX }],
            },
          ]}
        >
          <Progress.Bar
            color={color.CYAN_38}
            unfilledColor={color.GREY_48}
            progress={progress}
            height={8}
            width={300}
            style={{ borderWidth: 0 }}
          />
        </Animated.View>

        {(slideConfirmTarget && (
          <Animated.View
            style={[styles.ConfirmButton, { flexDirection: 'row', opacity: hasConfirm }]}
          >
            {renderButton('Skip', () => update.skip(), { marginRight: 10 })}
            {renderButton('Install', () => buttonConfirm())}
          </Animated.View>
        )) || (
          <Animated.View style={[styles.ConfirmButton, { opacity: slideEnd }]}>
            {renderButton('ALL DONE! PROCEED NOW', () => update.install())}
          </Animated.View>
        )}
      </View>

      <Animated.View style={[styles.FooterContainer, { opacity: hasUpdate }]}>
        <View
          style={{ flex: 1, justifyContent: 'center', paddingHorizontal: '2%', marginTop: '3%' }}
        >
          <View
            style={{
              width: '80%',
              paddingHorizontal: '25%',
              alignSelf: 'center',
              justifyContent: 'center',
            }}
          >
            <CertifiedRNGIcon />
          </View>
          <View style={{ alignSelf: 'center', marginTop: 10 }}>
            <Text style={styles.FooterText}>Certified RNG</Text>
          </View>
        </View>
        <View
          style={{ flex: 1, justifyContent: 'center', paddingHorizontal: '2%', marginTop: '3%' }}
        >
          <View
            style={{
              width: '80%',
              paddingHorizontal: '25%',
              alignSelf: 'center',
              justifyContent: 'center',
            }}
          >
            <FastWithdrawalIcon />
          </View>
          <View style={{ alignSelf: 'center', marginTop: 10 }}>
            <Text style={styles.FooterText}>Fast Withdrawals</Text>
          </View>
        </View>
        <View
          style={{ flex: 1, justifyContent: 'center', paddingHorizontal: '2%', marginTop: '3%' }}
        >
          <View
            style={{
              width: '80%',
              paddingHorizontal: '25%',
              alignSelf: 'center',
              justifyContent: 'center',
            }}
          >
            <SecureAppIcon />
          </View>
          <View style={{ alignSelf: 'center', marginTop: 10 }}>
            <Text style={styles.FooterText}>Secure App</Text>
          </View>
        </View>
        <View
          style={{ flex: 1, justifyContent: 'center', paddingHorizontal: '2%', marginTop: '3%' }}
        >
          <View
            style={{
              width: '80%',
              paddingHorizontal: '25%',
              alignSelf: 'center',
              justifyContent: 'center',
            }}
          >
            <CleanGamePlayIcon />
          </View>
          <View style={{ alignSelf: 'center', marginTop: 10 }}>
            <Text style={styles.FooterText}>Clean Gameplay</Text>
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  )
})
