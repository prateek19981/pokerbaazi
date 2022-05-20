import React from 'react'
import { View, Text, Share, Linking } from 'react-native'
import { images } from '@utils'
import { SwipeModal } from '../swipe-modal'
import { styles } from './poker-school-badge-earned-modal.styles'
import { CustomImage } from '../custom-image'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { Sentry } from '@services'
import { useNavigation } from '@react-navigation/native'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { translate } from '@translate'
import GenericBadgeInfo from '../../screens/poker-school-home/assets/genric-badge-info.svg'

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
      Sentry.log(`On share badge achievement :${JSON.stringify({ error })}`)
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
    >
       <View style={styles.Container}>
         <CustomTouchableOpacity isAnimated={true} style={styles.CloseButton} onPress={onHideModal}>
           <Icon name={'header-cross'} size={20} color={colors.palette.greyA2} />
         </CustomTouchableOpacity>
        <CustomImage source={images['image_' + modalIcon[0] + '_complete']}
          height={120}
          width={120}
          resizeMode={'contain'} />
        <Text style={styles.BadgeName}>{data?.badgeName}</Text>
        <Text style={styles.RewardMessage}>{data?.message}</Text>
        <View style={styles.CourseInfoContainer}>
          <View style={styles.AI}>
            <Icon name={'course-icon'} size={22} color={colors.palette.blue04} />
            <Text style={styles.IconSubText}>{data?.courseCount} {data?.courseCount > 1 ? `${translate('pokerSchoolStatic.courses')}` : `${translate('pokerSchoolStatic.course')}`}</Text>
          </View>
          <View style={styles.AI}>
            <Icon name={'video-icon'} size={22} color={colors.palette.blue04} />
            <Text style={styles.IconSubText}>{data?.videoCount} {data?.videoCount > 1 ? `${translate('pokerSchoolStatic.videos')}` : `${translate('pokerSchoolStatic.video')}`}</Text>
          </View>
          <View style={styles.AI}>
            <Icon name={'quiz-icon'} size={22} color={colors.palette.blue04} />
            <Text style={styles.IconSubText}>{data?.quizCount} {data?.quizCount > 1 ? `${translate('pokerSchoolStatic.quizzes')}` : `${translate('pokerSchoolStatic.quiz')}`}</Text>
          </View>
        </View>
        <View style={styles.RewardBlock}>
          <GenericBadgeInfo height={22} width={22}/>
          <Text style={styles.RewardText}>{data.reward}</Text>
        </View>
        <CustomTouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.ShareButtonWrapper}
          onPress={onShare}>
          <Text style={styles.ShareButtonText}>{translate('pokerSchoolStatic.shareMyAchievement')}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => {
          onHideModal()
          navigation.navigate('PokerSchoolCourses')
        }}><Text style={styles.Continue}>{translate('commonMessages.continue')}</Text></CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
}

export const PokerSchoolBadgeEarnedModal = React.memo(BadgeEarnedModal)
