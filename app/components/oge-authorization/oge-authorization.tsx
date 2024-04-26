import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { TOURNEY_LISTING_SCREENS } from '@constants'
import { images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

import { CustomFastText, CustomImage, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './oge-authorization.styles'

export interface IOGEAuthorizationRef {
  setIsBlockerVisible: (value: boolean) => void
}

export interface IOGEAuthorizationProps {
  ref?: IOGEAuthorizationRef
}

const defaultBlockerMessage = 'Unstable network. Trying to reconnect...'
const SCREENS = [...TOURNEY_LISTING_SCREENS]

const OGEAuthorizationComponent = observer(forwardRef((props: IOGEAuthorizationProps, ref:Ref<IOGEAuthorizationRef>) => {

  const store = useStores()
  const { checkGameSession, ogeLoginError } = store.AuthStore

  const [isBlockerVisible, setIsBlockerVisible] = useState<boolean>(false)
  const [isRetrying, setIsRetrying] = useState(false)

  const onRetry = useRef(async () => {
    setIsRetrying(true)
    await store.AuthStore.checkSessionAndLocation()
    setIsRetrying(false)
  }).current

  useEffect(() => {
    if (checkGameSession) {
      store.AuthStore.checkSessionAndLocation()
    }
  }, [checkGameSession])

  useImperativeHandle(ref, () => ({ setIsBlockerVisible }))

  return useMemo(() => {
    return (isBlockerVisible || ogeLoginError.isError) && SCREENS.includes(store.NavigationState.currentRouteName) ? (
      <View style={styles.Container}>
        <View style={styles.LottieTextContainer}>
          <CustomImage source={images.image_no_internet_icon} style={styles.NoConnectionImage} />
          <CustomFastText style={styles.BlockerMessage}>{ogeLoginError.isError ? ogeLoginError.errorMessage : defaultBlockerMessage}</CustomFastText>
        </View>
        {ogeLoginError.isError
          ? (
              <CustomTouchableOpacity disabled={isRetrying} onPress={onRetry} style={styles.ButtonContainerSecondary}>
                {isRetrying
                  ? <ActivityIndicator size={'small'} color={colors.palette.white} />
                  : <CustomFastText style={styles.ButtonText}>{'RETRY'}</CustomFastText>
                }
              </CustomTouchableOpacity>
            )
          : <ActivityIndicator color={colors.palette.white} style={styles.ActivityIndicator} size={'small'} />
        }
      </View>
    ) : null
  }, [isBlockerVisible, store.NavigationState.currentRouteName, ogeLoginError, isRetrying])

}))

export const OGEAuthorization = memo(OGEAuthorizationComponent)
