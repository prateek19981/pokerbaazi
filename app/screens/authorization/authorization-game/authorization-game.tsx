import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { Text, View } from 'react-native'

export const AuthorizationGame = observer(() => {
  const store = useStores()

  useEffect(() => {
    (async() => {
      if (!store.AuthStore.isGameLoggedIn) {
        const checkSession = await store.AuthStore.checkPokerSession(true, true)
        console.log("checkSession", checkSession)
        if (checkSession.networkError) {
          console.log("network error, should retry")
        } else if (!checkSession.success) {
          console.log("login did not happen successfully, Logout user")
        } else if (checkSession.success) {
          console.log("login happened successfully, check location now", store.AuthStore.sessionId)
          await store.AuthStore.checkUserLocation(store.AuthStore.sessionId)
        } else {
          console.log("wierd - should not come here")
        }
      }
    })()
  }, [store.AuthStore.isGameLoggedIn])

  return null

  // return (
  //   <SwipeModal
  //     isVisible={true}
  //     inOutAnimation={'slide'}
  //     onBackdropPress={null}
  //     onModalHide={null}
  //     showHeader={false}
  //     animationOffset={-500}
  //     enableSwipe={false}
  //   >
  //     <View><Text>Hello everyone!</Text></View>
  //   </SwipeModal>
  // )

})
