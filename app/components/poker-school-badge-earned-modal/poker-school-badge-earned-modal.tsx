import React from 'react'
import { View, Share } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { images } from '@utils'
import { colors } from '@theme'
import { config } from '@config'
import { ErrorHandler } from '@services'
import { translate } from '@translate'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '../icon'

import GenericBadgeInfo from '../../screens/poker-school-home/assets/genric-badge-info.svg'

import { styles } from './poker-school-badge-earned-modal.styles'

interface PokerSchoolBadgeEarnedModalProps {
  onHideModal?: any
  isVisible?: any
  data?: any
}

export const BadgeEarnedModal: React.FunctionComponent<PokerSchoolBadgeEarnedModalProps> = (props) => {
  const { isVisible, onHideModal, data } = props
  const navigation = useNavigation()

  const onShare = async () => {
    try {
      await Share.share({
        message: translate(`pokerSchoolStatic.shareBadgeAchievement`),
        title: 'badgeEarned'
      })
    } catch (error) {
      ErrorHandler.log(`On share badge achievement :${JSON.stringify({ error })}`)
    }
  }

  const modalIcon = data?.badgeName?.split(' ')

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={null}
      slideDirection={'bottom'}
      onModalHide={onHideModal}
      animationOffset={-500}
      showHeader={false}
      tag={'PokerSchoolBadgeEarnedModal'}
    >
       <View style={styles.Container}>
         <CustomTouchableOpacity style={styles.CloseButton} onPress={onHideModal}>
           <Icon name={'header-cross'} size={20} color={colors.palette.greyA2} />
         </CustomTouchableOpacity>
        <CustomImage source={images['image_' + modalIcon[0] + '_complete']}
          height={120}
          width={120}
          resizeMode={'contain'} />
        <CustomText style={styles.BadgeName}>{data?.badgeName}</CustomText>
        <CustomText style={styles.RewardMessage}>{data?.message}</CustomText>
        <View style={styles.CourseInfoContainer}>
          <View style={styles.AI}>
            <Icon name={'course-icon'} size={22} color={colors.palette.blue04} />
            <CustomText style={styles.IconSubText}>{data?.courseCount} {data?.courseCount > 1 ? `${translate('pokerSchoolStatic.courses')}` : `${translate('pokerSchoolStatic.course')}`}</CustomText>
          </View>
          <View style={styles.AI}>
            <Icon name={'video-icon'} size={22} color={colors.palette.blue04} />
            <CustomText style={styles.IconSubText}>{data?.videoCount} {data?.videoCount > 1 ? `${translate('pokerSchoolStatic.videos')}` : `${translate('pokerSchoolStatic.video')}`}</CustomText>
          </View>
          <View style={styles.AI}>
            <Icon name={'quiz-icon'} size={22} color={colors.palette.blue04} />
            <CustomText style={styles.IconSubText}>{data?.quizCount} {data?.quizCount > 1 ? `${translate('pokerSchoolStatic.quizzes')}` : `${translate('pokerSchoolStatic.quiz')}`}</CustomText>
          </View>
        </View>
        <View style={styles.RewardBlock}>
          <GenericBadgeInfo height={22} width={22}/>
          <CustomText style={styles.RewardText}>{data.reward}</CustomText>
        </View>
        <CustomTouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.ShareButtonWrapper}
          onPress={onShare}>
          <CustomText style={styles.ShareButtonText}>{translate('pokerSchoolStatic.shareMyAchievement')}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => {
          onHideModal()
          navigation.navigate('PokerSchoolCourses')
        }}><CustomText style={styles.Continue}>{translate('commonMessages.continue')}</CustomText></CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
}

export const PokerSchoolBadgeEarnedModal = React.memo(BadgeEarnedModal)
