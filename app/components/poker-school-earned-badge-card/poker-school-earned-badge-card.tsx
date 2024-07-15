import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import { CustomImage, CustomText } from '../custom-native-components'
import { ProgressBar } from '../progress-bar'

import { makeStyles } from './poker-school-earned-badge-card.styles'

export interface PokerSchoolEarnedBadgeCardProps {
  onShowLearningModal: any
}

export const PokerSchoolEarnedBadgeCard: React.FunctionComponent<PokerSchoolEarnedBadgeCardProps> = observer(
  (props: PokerSchoolEarnedBadgeCardProps) => {
    const store = useStores()
    const { onShowLearningModal } = props
    const { badgesEarnedByUser } = store.PokerSchoolStore.Badge
    const [progressWidth, setProgressWidth] = useState(0)
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const onLayout = (event) => {
      const { width } = event.nativeEvent.layout
      setProgressWidth(width)
    }

    return (
      <View style={styles.Container}>
        {badgesEarnedByUser.map((item, index) => {
          const coursesRatio = item?.ratio?.split(' / ') || 0
          const coursePercentage = (+coursesRatio[0] / +coursesRatio[1]) * 100
          const image = item?.badgeName.split(' ')
          return (
            <View key={index} style={styles.SubContainer}>
              {item?.reward ? (
                <View style={styles.ViewBadgeContainer}>
                  <View style={styles.ImageNameContainer}>
                    <CustomImage
                      source={images['image_' + image[0] + '_welcome']}
                      height={32}
                      width={32}
                      contentFit={'contain'}
                    />
                    <CustomText style={styles.BadgeName}>{item?.badgeName}</CustomText>
                  </View>
                  <CustomText style={styles.ViewBadge} onPress={() => onShowLearningModal(item)}>
                    {translate('pokerSchoolStatic.viewBadge')}
                  </CustomText>
                </View>
              ) : (
                <View style={styles.ProgressContainer}>
                  <CustomImage
                    source={images['image_' + image[0] + '_welcome']}
                    height={68}
                    width={68}
                    contentFit={'contain'}
                  />
                  <View style={styles.ProgressDataContainer} onLayout={onLayout}>
                    <CustomText style={styles.AllMostTheir}>
                      {translate('pokerSchoolStatic.youAreAlmostThere')}
                    </CustomText>
                    <CustomText style={styles.BadgeProgressMessage}>{item?.message}</CustomText>
                    {item?.ratio && (
                      <>
                        <ProgressBar
                          progress={coursePercentage}
                          width={progressWidth}
                          style={styles.ProgressBar}
                          progressStyle={styles.Progress}
                        />
                        <CustomText style={styles.ProgressRatioText}>
                          {item?.ratio.replace(/\s+/g, '')} {translate('pokerSchoolStatic.courseCompleted')}
                        </CustomText>
                      </>
                    )}
                  </View>
                </View>
              )}
              {index < badgesEarnedByUser?.length - 1 ? <View style={styles.Divider} /> : null}
            </View>
          )
        })}
      </View>
    )
  },
)
