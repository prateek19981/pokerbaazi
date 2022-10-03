import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { FlatList, images, convertNumberToCommasKLC, getCountDownTime } from '@utils'
import { GAME_LIST_TYPE, PRIZE_TYPES } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { makeStyles } from './personalised-targets-bottom-modal.styles'

export const PersonalisedTargetsBottomModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isModalDataLoading = true, isPersonalisedTargetModalSeen = true, personalisedTargetModalData = {}, setTargetSeen } = store.UserStore
  const { prizes = [], targetId = '', expireOn = '' } = personalisedTargetModalData

  const getExpiryCountDown = (expireOn) => {
    const expireTime = getCountDownTime(expireOn)
    return expireTime.includes('s') ? '1m' : expireTime
  }
  const closeBottomModal = () => {
    store.UserStore.setShowPersonalisedTargetModal(true)
    setTargetSeen(targetId)
  }

  const handleButtonPress = () => {
    closeBottomModal()
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }

  const renderItem = ({ item }) => {
    switch (item.type) {
      case PRIZE_TYPES.TOURNAMENT:
        return (
          <View style={[styles.TargetView, styles.TargetTicket]}>
            <CustomImage source={images['image_prize_ticket_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <CustomText numberOfLines={1} style={styles.TargetText}>{`ticket: ${item.value}`}</CustomText>
          </View>
        )
      case PRIZE_TYPES.RCC:
        return (
          <View style={[styles.TargetView, styles.TargetCash]}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <CustomText numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value, true, false, false, false)} `}
              <CustomText numberOfLines={1} style={styles.TargetText}>{translate("personalisedTarget.prizeTypes.rcc")}</CustomText>
            </CustomText>
          </View>
        )
      case PRIZE_TYPES.RCB:
        return (
          <View style={[styles.TargetView, styles.TargetCash]}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <CustomText numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value, true, false, false, false)} `}
              <CustomText numberOfLines={1} style={styles.TargetText}>{translate("personalisedTarget.prizeTypes.rcb")}</CustomText>
            </CustomText>
          </View>
        )
      case PRIZE_TYPES.COMMISSION:
        return (
          <View style={[styles.TargetView, styles.TargetCash]}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <CustomText numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value, true, false, false, false)} `}
              <CustomText numberOfLines={1} style={styles.TargetText}>{translate("personalisedTarget.prizeTypes.commission")}</CustomText>
            </CustomText>
          </View>
        )
      default:
        return <></>
    }
  }

  const ListOfTargets = () => {
    return (
      <View style={styles.StarImageContainer}>
        <CustomImageBackground source={images['image_star_background']} resizeMode={'stretch'} style={styles.StarImage}>
          <View style={styles.TargetImageContainer}>
          <CustomImage source={images['image_target_icon']} resizeMode={'cover'} style={styles.TargetImage} />
          </View>
          <CustomText style={styles.PrizeText}>PRIZE TO BE WON</CustomText>
          <View style={styles.ScrollContainer}>
            <FlatList showsVerticalScrollIndicator={false} data={prizes} renderItem={renderItem} keyExtractor={(item, index) => `PickerItem-${index}`} />
          </View>
      </CustomImageBackground>
      </View>
    )
  }
  if (isModalDataLoading) {
    return null
  } else {
    return (
      <SwipeModal
        enableSwipe={true}
        onBackdropPress={closeBottomModal}
        showHeader={false}
        isVisible={!isPersonalisedTargetModalSeen}
        inOutAnimation={'slide'}
        slideDirection={'bottom'}
        containerStyle={styles.ContainerStyle}
        animationOffset={-350}
      >
        <View style={styles.ModalContainer}>
          <CustomImage source={images['image_you_are_chosen']} resizeMode={'cover'} style={styles.HeaderImage} />
          <ListOfTargets />
          <View style={styles.ExpiryContainer}>
            <CustomText style={styles.DescriptionText}>
              {`Expire in `}
              <CustomText style={styles.HighlightedText}>{getExpiryCountDown(expireOn)}</CustomText>
            </CustomText>
          </View>
          <CustomTouchableOpacity onPress={ handleButtonPress } style={styles.ButtonBackground}>
            <CustomImageBackground source={images['button_start_earning']} resizeMode={'cover'} style={styles.ButtonBackground}>
              <CustomText style={styles.ButtonText}>START EARNING</CustomText>
            </CustomImageBackground>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }
})
