import React, { useRef, useState } from 'react'
import { translate } from '@translate'
import { CustomFastText, CustomImage, CustomPressable, CustomView, Icon } from '@components'
import { GameLobbyUtils, trackEventCleverTap, TRACK_EVENTS, Logger, images } from '@utils'
import { useStores } from '@models'
import { styles } from './private-banner.styles'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { ActivityIndicator, Alert } from 'react-native'
import { RAF_PLOTLINE_TEST_ID } from '@constants'

export const PrivateBanner = () => {
  const store = useStores()
  const [isJoining, setIsJoining] = useState(false)
  const navigation = useNavigation()
  const handleJoinPrivateTable = useRef(async (inviteCode: string) => {
    setIsJoining(true)
    const data = await GameLobbyUtils?.joinPrivateTable(inviteCode)
    setIsJoining(false)
    const { serverAddress } = data
    if (!serverAddress) {
      Alert.alert('Error', data.errorMessage || 'Unable to open table. Please try again later.')
    }
  }).current
  const onPress = () => {
    try {
      trackEventCleverTap(TRACK_EVENTS.RAF_PRIVATE_TABLE_BANNER_CLICKED,store.AuthStore, {
          screenName: store.NavigationState.currentRouteName || ''
        }, true, true )
    } catch (error) {
        Logger.log('[RAF] event error RAF_PRIVATE_TABLE_BANNER_CLICKED',JSON.stringify(error))
    }
    navigation.navigate('HomePrivateGamesCreateTableModal', { onPress: handleJoinPrivateTable, duplicate: false })
  }
  return (
    <CustomPressable testID={RAF_PLOTLINE_TEST_ID.PRIVATE_BANNER} style={styles.BannerContainer} onPress={onPress}>
      <CustomView style={styles.TextContainer}>
        <CustomFastText style={styles.MainText}>{translate('referAndEarn.createTable')}</CustomFastText>
        <CustomFastText style={styles.SubText}>{translate('referAndEarn.enjoyPoker')}</CustomFastText>
        <CustomView style={styles.ButtonContainer}>
          <CustomView style={styles.IconContainer}>
            {isJoining ? <ActivityIndicator /> : <Icon name="addition" color={colors.palette.white} size={12} />}
          </CustomView>
          <CustomFastText style={styles.ButtonText}>{translate('referAndEarn.create')}</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomImage source={images.image_private_banner} style={styles.Image} />
    </CustomPressable>
  )
}
