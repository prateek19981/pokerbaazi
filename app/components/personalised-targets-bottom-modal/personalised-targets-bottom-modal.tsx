import React, { useRef } from 'react'
import { View, Text } from 'react-native'
import { makeStyles } from './personalised-targets-bottom-modal.styles'
import { useTheme } from '@theme'
import { CustomImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal } from '@components'
import {
  cooldownDaysCalculator,
  FlatList,
  images,
} from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE } from '@constants'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

export const PersonalisedTargetsBottomModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isPersonalisedTargetModalSeen = true, personalisedTargetModalData = {}, isLoadingProfileDetails = false, setTargetSeen } = store.UserStore

  const closeBottomModal = useRef(() => {
    store.UserStore.setShowPersonalisedTargetModal(true)
  }).current

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'tournament':
        return (
          <View style={styles.TargetViewTicket}>
            <CustomImage
              source={images['image_prize_ticket_icon']}
              style={styles.IconContainer}
              resizeMode={'contain'}
            />
            <Text numberOfLines={1} style={styles.TargetText}>{`ticket: ${item.value}`}</Text>
          </View>
        )
      case 'rcc':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <Text numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value)} real cash commission`}</Text>
          </View>
        )
      case 'rcb':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <Text numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value)} real cash bonus`}</Text>
          </View>
        )
      case 'commission':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.IconContainer} resizeMode={'contain'} />
            <Text numberOfLines={1} style={styles.TargetText}>{`${convertNumberToCommasKLC(item.value)} commission`}</Text>
          </View>
        )
      default:
        return <></>
    }
  }

  const { prizes = [], targetId = '', expireOn = '' } = personalisedTargetModalData

  const ListOfTargets = () => {
    return (
      <CustomImageBackground source={images['image_star_background']} resizeMode={'cover'} style={styles.StarImage}>
        <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetImage} />
        <Text style={styles.PrizeText}>PRIZE TO BE WON</Text>
        <View style={styles.ScrollContainer}>
          <FlatList showsVerticalScrollIndicator={false} data={prizes} renderItem={renderItem} keyExtractor={(item, index) => `PickerItem-${index}`} />
        </View>
        <View style={styles.ExpiryContainer}>
          <Text style={styles.DescriptionText}>
            {`Expire in `}
            <Text style={styles.HighlightedText}>{Math.abs(cooldownDaysCalculator(expireOn))} days</Text>
          </Text>
        </View>
      </CustomImageBackground>
    )
  }
  return (<>
    {
    !isLoadingProfileDetails &&
      <SwipeModal
        onModalHide={closeBottomModal}
        enableSwipe={true}
        onBackdropPress={closeBottomModal}
        showHeader={false}
        isVisible={!isPersonalisedTargetModalSeen}
        inOutAnimation={'slide'}
        slideDirection={'bottom'}
        containerStyle={{ justifyContent: 'flex-end' }}
        animationOffset={-350}
      >
        <View style={styles.ModalContainer}>
          <CustomImage source={images['image_you_are_chosen']} resizeMode={'cover'} style={styles.HeaderImage} />
          <ListOfTargets />

              <CustomTouchableOpacity
                onPress={() => {
                  closeBottomModal()
                  navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
                  setTargetSeen(targetId)
                }}
              >
                <CustomImageBackground
                  source={images['button_start_earning']}
                  resizeMode={'cover'}
                  style={styles.ButtonBackground}
                >
                  <Text style={styles.ButtonText}>START EARNING</Text>
                </CustomImageBackground>
              </CustomTouchableOpacity>
            </View>
      </SwipeModal>
    }
    </>
  )
})
