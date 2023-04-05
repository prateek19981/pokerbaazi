import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { LoadProgress } from '../load-progress'
import { Icon } from '../icon'

import { PokerSchoolWelcomeModalProps } from './poker-school-welcome-modal.props'
import { styles } from './poker-school-welcome-modal.styles'

export const WelcomeModal: React.FunctionComponent<PokerSchoolWelcomeModalProps> = observer(() => {
  const rootStore = useStores()
  const { userBadgeProgressInfo, isLoading } = rootStore.PokerSchoolStore.Badge
  const [isVisible, setIsVisible] = useState(true)
  const onModalHide = () => {
    setIsVisible(false)
  }

  return (
    <SwipeModal
      isVisible={isVisible}
      tag={'PokerSchoolWelcomeModal'}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      animationOffset={-500}
      slideDirection={'bottom'}
      showHeader={false}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Container}
    >
      {isLoading
        ? <View><LoadProgress visible={true} /></View>
        : <View style={styles.ContentContainer}>
          <View style={styles.CloseButtonContainer} />
          <CustomText style={styles.WelcomeText}>{translate('pokerSchoolStatic.welcomeToPokerSchool')}</CustomText>
          <View style={styles.TopIconContainer}>
            {userBadgeProgressInfo.map((item, index) => {
              const image = item?.badgeName.split(' ')
              return (
                <React.Fragment key={item.badgeName}>
                  <View style={[styles.IconContainer, { opacity: item?.rewardMessage && 0.6 }]}>
                    <View style={styles.AI}>
                      <View style={styles.Icon}>
                        {<CustomImage source={images['image_' + image[0] + '_welcome']} height={56} width={56} />}
                      </View>
                      {index < userBadgeProgressInfo?.length - 1 && (
                        <View style={styles.DashContainer}>
                          <View style={styles.Dashed} />
                        </View>
                      )}
                    </View>
                    <View
                      style={styles.DataContainer}
                    >
                      <CustomText style={styles.IconText}>{item?.badgeName} {translate('pokerSchoolStatic.journey')}</CustomText>
                      <CustomText style={styles.Message}>{item?.message || item?.rewardMessage}</CustomText>
                      {!item?.rewardMessage && (
                        <View
                          style={styles.CourseInfoContainer}
                        >
                          <View style={styles.AI}>
                            <Icon name={'course-icon'} size={22} color={colors.palette.blue04} />
                            <CustomText style={styles.IconSubText}>{item?.courseCount} {item?.courseCount > 1 ? `${translate('pokerSchoolStatic.courses')}` : `${translate('pokerSchoolStatic.course')}`}</CustomText>
                          </View>
                          <View style={styles.AI}>
                            <Icon name={'video-icon'} size={22} color={colors.palette.blue04} />
                            <CustomText style={styles.IconSubText}>{item?.videoCount} {item?.videoCount > 1 ? `${translate('pokerSchoolStatic.videos')}` : `${translate('pokerSchoolStatic.video')}`}</CustomText>
                          </View>
                          <View style={styles.AI}>
                            <Icon name={'quiz-icon'} size={22} color={colors.palette.blue04} />
                            <CustomText style={styles.IconSubText}>{item?.quizCount} {item?.quizCount > 1 ? `${translate('pokerSchoolStatic.quizzes')}` : `${translate('pokerSchoolStatic.quiz')}`}</CustomText>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>

                  {index < userBadgeProgressInfo?.length - 1 && (
                    <View style={styles.DashView}>
                      <View style={styles.Dashed} />
                    </View>
                  )}
                </React.Fragment>
              )
            })}
          </View>
          <View>
            <CustomTouchableOpacity
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={styles.GotItWrapper}
              onPress={onModalHide}
            >
              <CustomText style={styles.GotIt}>
                {translate('pokerSchoolStatic.okGotIt')}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>}
    </SwipeModal>
  )
})

export const PokerSchoolWelcomeModal = React.memo(WelcomeModal)
