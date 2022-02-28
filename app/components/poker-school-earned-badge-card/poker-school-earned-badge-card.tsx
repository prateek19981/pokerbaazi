import React, { useState } from 'react'
import { Text, View } from 'react-native'

import { useTheme } from '@theme'

import { CustomImage } from '../custom-image'

import { images } from '@utils'
import { ProgressBar } from '../progress-bar'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { makeStyles } from './poker-school-earned-badge-card.styles'
import { translate } from '@translate'

export interface PokerSchoolEarnedBadgeCardProps {
  onShowLearningModal: any
}

export const PokerSchoolEarnedBadgeCard: React.FunctionComponent<PokerSchoolEarnedBadgeCardProps> = observer((props: PokerSchoolEarnedBadgeCardProps) => {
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
        return (<View key={index} style={styles.SubContainer}>
          {item?.reward ? <View style={styles.ViewBadgeContainer}>
              <View style={styles.ImageNameContainer}>
                <CustomImage source={images['image_' + image[0] + '_welcome']}
                  height={32}
                  width={32}
                  resizeMode={'contain'} />
                <Text style={styles.BadgeName}>{item?.badgeName}</Text>
              </View>
                <Text style={styles.ViewBadge} onPress={() => onShowLearningModal(item)}>{translate('pokerSchoolStatic.viewBadge')}</Text>
            </View>
            : <View style={styles.ProgressContainer}>
              <CustomImage source={images['image_' + image[0] + '_welcome']}
                height={68}
                width={68}
                resizeMode={'contain'}
              />
              <View style={styles.ProgressDataContainer} onLayout={onLayout}>
                <Text style={styles.AllMostTheir}>{translate('pokerSchoolStatic.youAreAlmostThere')}</Text>
                <Text style={styles.BadgeProgressMessage}>{item?.message}</Text>
                {item?.ratio && <><ProgressBar progress={coursePercentage}
                  width={progressWidth}
                  style={styles.ProgressBar}
                  progressStyle={styles.Progress} />
                  <Text style={styles.ProgressRatioText}>{item?.ratio.replace(/\s+/g, '')} {translate('pokerSchoolStatic.courseCompleted')}</Text></>}
              </View>
            </View>}
          {index < badgesEarnedByUser?.length - 1
            ? <View style={styles.Divider} /> : null}
        </View>)
      })}
    </View>
  )
})
