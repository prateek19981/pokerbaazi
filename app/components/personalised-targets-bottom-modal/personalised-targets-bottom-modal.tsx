import React from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  PersonalisedTargetsPrizeItem,
  SwipeModal,
} from '@components'
import { getCountDownTime, images } from '@utils'
import { GAME_LIST_TYPE } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './personalised-targets-bottom-modal.styles'
import { ModalAnimation } from '../swipe-modal/swipe-modal.props'

export const PersonalisedTargetsBottomModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isModalDataLoading = true, isPersonalisedTargetModalSeen = true, personalisedTargetModalData = {}, personalisedModalTargetIdToBeSeen } = store.UserStore
  const { milestones = [], expireOn = '' } = personalisedTargetModalData

  const getExpiryCountDown = (expireOn) => {
    const expireTime = getCountDownTime(expireOn)
    return expireTime.includes('s') ? '1m' : expireTime
  }
  const closeBottomModal = () => {
    if (personalisedModalTargetIdToBeSeen) {
      store.UserStore.setTargetSeen()
    }
  }

  const handleButtonPress = () => {
    closeBottomModal()
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }

  const ListOfTargets = () => {
    return (
      <View style={styles.StarImageContainer}>
        <CustomImageBackground source={images.image_star_background} resizeMode={'stretch'} style={styles.StarImage}>
          <View style={styles.TargetImageContainer}>
            <CustomImage source={images.image_target_icon} resizeMode={'cover'} style={styles.TargetImage} />
          </View>
          <CustomText style={styles.PrizeText}>PRIZE TO BE WON</CustomText>
          <ScrollView showsVerticalScrollIndicator = { false } style={styles.ScrollContainer}>
            {
              milestones.map(milestone => {
                return milestone.prizes.map((prize, index) => {
                  return (
                    <PersonalisedTargetsPrizeItem
                      key={`prize-${milestone.milestoneId}-${index}`}
                      prize={prize}
                      showFullTitle={true}
                      containerStyle={prize.type === 'tournament' ? styles.TournamentContainer : styles.PrizeViewContainer}
                      imageStyle={styles.PrizeViewImage}
                      textStyle={styles.PrizeViewText}
                    />
                  )
                })
              })
            }
          </ScrollView>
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
        inOutAnimation={ModalAnimation.SLIDE}
        slideDirection={'bottom'}
        containerStyle={styles.ContainerStyle}
        animationOffset={-350}
        tag={'PersonalisedTargetsBottomModal'}
      >
        <View style={styles.ModalContainer}>
          <CustomImage source={images.image_you_are_chosen} resizeMode={'cover'} style={styles.HeaderImage} />
          <ListOfTargets />
          <View style={styles.ExpiryContainer}>
            <CustomText style={styles.DescriptionText}>
              {`Expire in `}
              <CustomText style={styles.HighlightedText}>{getExpiryCountDown(expireOn)}</CustomText>
            </CustomText>
          </View>
          <CustomTouchableOpacity onPress={ handleButtonPress } style={styles.ButtonBackground}>
            <CustomImageBackground source={images.button_start_earning} resizeMode={'cover'} style={styles.ButtonBackground}>
              <CustomText style={styles.ButtonText}>START EARNING</CustomText>
            </CustomImageBackground>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }
})
