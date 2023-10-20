import { ActivityIndicator, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { Device, images } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { makeStyles } from './authorization-game.styles'

const AuthorizationErrorModal = ({ onLogout, onRetry, isRetrying, errorMessage }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
          <CustomText style={styles.ButtonText}>{'Logout'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={onRetry} style={[styles.ButtonContainerSecondary, isRetrying && styles.ButtonContainerRetrying]}>
          <CustomText style={styles.ButtonText}>{isRetrying ? 'Retrying' : 'Retry'}</CustomText>
          { isRetrying && <ActivityIndicator size={'small'} color={colors.palette.white}/>}
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export const AuthorizationGame = observer(() => {
  const store = useStores()
  const { logout } = store.AuthStore
  const { setGameAuthNetworkError } = store.AppStateStore
  const [gameLoginNetworkError, setGameLoginNetworkError] = useState(false)
  const [isRetrying, setIsRetrying] = useState(false)
  const [errorMessage, setErrorMessage] = useState(translate(`emptyStateMessages.somethingWentWrong`))

  const checkSessionAndLocation = async () => {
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
  }

  useEffect(() => {
    (async() => {
      if (!store.AuthStore.isGameLoggedIn) {
        await checkSessionAndLocation()
      }
    })()
  }, [store.AuthStore.isGameLoggedIn])

  const onLogout = () => {
    logout()
  }

  const onRetry = async () => {
    setIsRetrying(true)
    await checkSessionAndLocation()
    setIsRetrying(false)
  }

  if (!gameLoginNetworkError) {
    return null
  }

  return (
    <AuthorizationErrorModal onLogout={onLogout} onRetry={onRetry} isRetrying={isRetrying} errorMessage={errorMessage} />
  )

})
