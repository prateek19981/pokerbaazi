import React, { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import BottomSheet from '@gorhom/bottom-sheet'

import { CustomImage, CustomText, CustomTouchableOpacity, PersonalisedTargetsPrizeItem } from '@components'
import { images, getCountDownTimeFull } from '@utils'
import { GAME_LIST_TYPE } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './personalised-targets-bottom-modal.styles'

const TargetsList = ({ milestones }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.TargetListContainer}>
      <CustomText style={styles.PrizeText}>PRIZE TO BE WON</CustomText>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.ScrollContainer}>
        {milestones.map((milestone: { prizes: ObjectType[]; milestoneId: number }) => {
          return milestone.prizes.map((prize, index) => {
            return (
              <PersonalisedTargetsPrizeItem
                key={`prize-${milestone.milestoneId}-${index}`}
                prize={prize}
                showFullTitle={true}
                containerStyle={prize.type === 'tournament' ? styles.TournamentContainer : styles.PrizeViewContainer}
                imageStyle={styles.PrizeViewImage}
                textStyle={styles.PrizeViewText}
                textContainerStyle={styles.PrizeViewTextContainer}
              />
            )
          })
        })}
      </ScrollView>
    </View>
  )
}

export const PersonalisedTargetsBottomModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const bottomSheetRef = useRef<BottomSheet>(null)

  const { isModalDataLoading = true, isPersonalisedTargetModalSeen = true, personalisedTargetModalData = {}, personalisedModalTargetIdToBeSeen } = store.UserStore
  const { milestones = [], expireOn = '' } = personalisedTargetModalData

  const closeModal = () => {
    bottomSheetRef.current.close()
  }
  const onClose = () => {
    if (personalisedModalTargetIdToBeSeen) {
      bottomSheetRef.current.close()
      store.UserStore.setTargetSeen()
    }
  }

  const handleButtonPress = () => {
    closeModal()
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }

  if (isModalDataLoading || isPersonalisedTargetModalSeen) {
    return null
  }

  return (
    <BottomSheet
      ref={bottomSheetRef}
      backgroundStyle={styles.ContainerBackground}
      handleIndicatorStyle={styles.HandleIndicatorStyle}
      onClose={onClose}
      enablePanDownToClose={true}
      snapPoints={['100%']}
    >
      <View style={styles.Container}>
        <CustomTouchableOpacity activeOpacity={1} style={styles.Backdrop} onPress={closeModal} >
          <CustomTouchableOpacity style={styles.ContentContainer} activeOpacity={1}>
            <CustomImage source={images.target_background} resizeMode={'cover'} style={styles.HeaderImage} />
            <View style={styles.HandleBar}/>
            <TargetsList milestones={milestones}/>
              <View style={styles.ExpiryContainer}>
                <CustomText style={styles.DescriptionText}>
                  {`Expire in `}
                  <CustomText style={styles.HighlightedText}>{getCountDownTimeFull(expireOn)}</CustomText>
                </CustomText>
              </View>
              <CustomTouchableOpacity onPress={handleButtonPress} style={styles.ButtonBackground}>
                <CustomText style={styles.ButtonText}>START EARNING</CustomText>
              </CustomTouchableOpacity>
          </CustomTouchableOpacity>
        </CustomTouchableOpacity>
      </View>
    </BottomSheet>
  )
})
