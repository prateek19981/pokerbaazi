import React, { useEffect, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomShadowedView,
  ReanimatedScrollView,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow,
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { GameLobbyUtils, images } from '@utils'
import { translate } from '@translate'

import { makeStyles } from './join-table.styles'
import Reanimated, { FadeInDown, useAnimatedRef, useScrollViewOffset } from 'react-native-reanimated'
import { InviteCodeJoin } from '../invite-code-join/invite-code-join'
import { IMAGE_RATIO } from '../../home-private-games.style'

export interface JoinTablePropsV2 {
  navigation: any
  route: {
    params: {
      tab?: string,
      inviteCode?: string
    }
  }
}

export const HomePrivateGamesJoinTable: React.FunctionComponent<JoinTablePropsV2> = observer(props => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)

  const inviteCodeParam = props?.route?.params?.inviteCode || ''
  const [isJoining, setIsJoining] = useState(!!inviteCodeParam)

  const handleJoinPrivateTable = useRef(async (inviteCode: string) => {
    setIsJoining(true)
    const data = await GameLobbyUtils.joinPrivateTable(store, inviteCode)
    setIsJoining(false)
    const { serverAddress } = data
    if (!serverAddress) {
      Alert.alert('Error', data.errorMessage || 'Unable to open table. Please try again later.')
    }
  }).current

  useEffect(() => {
    if (inviteCodeParam) {
      props.route.params.inviteCode = null
      handleJoinPrivateTable(inviteCodeParam)
    }
  }, [inviteCodeParam])

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
      <ReanimatedScrollView ref={scrollRef}>
        <ScreenHeaderScrollableImage
          scrollY={scrollOffset}
          imageSource={images.image_private_join_header}
          imageRatio={IMAGE_RATIO}
          imageContainerStyle={styles.HeaderImageContainer}
        />
        <CustomShadowedView>
          <Reanimated.View style={styles.CardView} entering={FadeInDown.springify()}>
            <CustomFastText style={styles.InfoText}>{translate(`privateTable.enterInviteCodev2`)}</CustomFastText>
            <InviteCodeJoin handleJoinPrivateTable={handleJoinPrivateTable} isJoining={isJoining} />
          </Reanimated.View>
        </CustomShadowedView>
      </ReanimatedScrollView>
      <ScreenHeaderScrollable scrollY={scrollOffset} title={'Join Table'} dividerOffset={120} />
    </View>
  )
})
