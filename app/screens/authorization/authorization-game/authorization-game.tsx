import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomTouchableOpacity, GenericErrorLottie, SwipeModal } from '@components'
import { ActivityIndicator, Text, View } from 'react-native'
import { images } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './authorization-game.styles'
import { translate } from '@translate'

const AuthorizationErrorModal = ({ onLogout, onRetry, isRetrying, errorMessage }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      <View style={styles.ErrorComponent}>
        <GenericErrorLottie
          detail={errorMessage.toString()}
          lottieSource={images['image_no_internet']}
          isLottie={false}
          isImage={true}
        />
      </View>
      <View style={styles.ButtonWrapper}>
        <CustomTouchableOpacity disabled={isRetrying} onPress={onLogout} style={styles.ButtonContainer}>
          <Text style={styles.ButtonText}>{'Logout'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={onRetry} style={[styles.ButtonContainerSecondary, isRetrying && styles.ButtonContainerRetrying]}>
          <Text style={styles.ButtonText}>{isRetrying ? 'Retrying' : 'Retry'}</Text>
          { isRetrying && <ActivityIndicator size={'small'} color={colors.palette.white}/>}
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export const AuthorizationGame = observer(() => {
  const store = useStores()
  const { logout } = store.AuthStore

  const [gameLoginNetworkError, setGameLoginNetworkError] = useState(false)
  const [isRetrying, setIsRetrying] = useState(false)
  const [errorMessage, setErrorMessage] = useState(translate(`emptyStateMessages.somethingWentWrong`))

  const checkSessionAndLocation = async () => {
    const checkSession = await store.AuthStore.checkPokerSession(true, true)
    console.log("checkSession", checkSession)
    if (checkSession.networkError) {
      setErrorMessage(translate(`emptyStateMessages.noInternetAvailable2`))
      setGameLoginNetworkError(true)
    } else if (!checkSession.success) {
      setErrorMessage(translate(`emptyStateMessages.somethingWentWrong`))
      setGameLoginNetworkError(true)
    } else if (checkSession.success) {
      setErrorMessage(".")
      setGameLoginNetworkError(false)
      store.AuthStore.checkUserLocation(store.AuthStore.sessionId)
    } else {
      setErrorMessage(translate(`emptyStateMessages.somethingWentWrong`))
      setGameLoginNetworkError(true)
      console.log("wierd - should not come here")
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
    // <SwipeModal
    //   isVisible={true}
    //   inOutAnimation={'slide'}
    //   onBackdropPress={null}
    //   onModalHide={null}
    //   showHeader={false}
    //   animationOffset={500}
    //   enableSwipe={false}
    // >
    <AuthorizationErrorModal onLogout={onLogout} onRetry={onRetry} isRetrying={isRetrying} errorMessage={errorMessage} />
    // </SwipeModal>
  )

})
