import { ActivityIndicator, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { Device, images } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { makeStyles } from './authorization-game.styles'

export const AuthorizationGame = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { checkGameSession } = store.AuthStore
  const { setGameAuthNetworkError } = store.AppStateStore
  const [gameLoginNetworkError, setGameLoginNetworkError] = useState(false)
  const [isRetrying, setIsRetrying] = useState(false)
  const [errorMessage, setErrorMessage] = useState(translate(`emptyStateMessages.somethingWentWrong`))

  const checkSessionAndLocation = useRef(async () => {
    const checkSession = await store.AuthStore.checkPokerSession(true, true)
    if (checkSession?.networkError) {
      if (checkSession?.errorMessage) {
        setErrorMessage(checkSession?.errorMessage)
      } else {
        setErrorMessage(translate(`emptyStateMessages.noInternetAvailable2`))
      }
      setGameLoginNetworkError(true)
      setGameAuthNetworkError(true)
    } else if (!checkSession?.success) {
      if (checkSession?.errorMessage) {
        setErrorMessage(checkSession?.errorMessage)
      } else {
        setErrorMessage(translate(`emptyStateMessages.somethingWentWrong`))
      }
      setGameLoginNetworkError(true)
      setGameAuthNetworkError(true)
    } else if (checkSession?.success) {
      setErrorMessage(".")
      setGameLoginNetworkError(false)
      setGameAuthNetworkError(false)
      !Device.isDebug && Device.isFull && store.AuthStore.checkUserLocation()
    } else {
      if (checkSession?.errorMessage) {
        setErrorMessage(checkSession?.errorMessage)
      } else {
        setErrorMessage(translate(`emptyStateMessages.somethingWentWrong`))
      }
      setGameLoginNetworkError(true)
      setGameAuthNetworkError(true)
    }
  }).current

  useEffect(() => {
    if (checkGameSession) {
      checkSessionAndLocation()
    }
  }, [checkGameSession])

  useEffect(() => {
    store.PokerTables.getUserJoinedRooms()
  }, [])

  const onLogout = useRef(() => {
    store.AuthStore.logout()
  }).current

  const onRetry = useRef(async () => {
    setIsRetrying(true)
    await checkSessionAndLocation()
    setIsRetrying(false)
  }).current

  if (!gameLoginNetworkError) {
    return null
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ErrorComponent}>
        <GenericErrorLottie
          detail={String(errorMessage)}
          lottieSource={images['image_no_internet']}
          isLottie={false}
          isImage={true}
        />
      </View>
      <View style={styles.ButtonWrapper}>
        <CustomTouchableOpacity disabled={isRetrying} onPress={onLogout} style={styles.ButtonContainer}>
          <CustomFastText style={styles.ButtonText}>{'Logout'}</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={onRetry} style={[styles.ButtonContainerSecondary, isRetrying && styles.ButtonContainerRetrying]}>
          <CustomFastText style={styles.ButtonText}>{isRetrying ? 'Retrying' : 'Retry'}</CustomFastText>
          { isRetrying && <ActivityIndicator size={'small'} color={colors.palette.white}/>}
        </CustomTouchableOpacity>
      </View>
    </View>
  )

})
