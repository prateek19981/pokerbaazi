import { useNavigation } from '@react-navigation/native'
import React from 'react'
import {
  CustomView,
  CustomImage,
  CustomTouchableOpacity,
  Icon,
  CustomText
} from '@components'

import { styles } from './poker-tv-learn-widget.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { getImage } from '@assets'

export const PokerTvLearnWidget = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const onPress = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: 'PokerTvMain',
      section: 'Mid Video Banner',
      section_title: 'Learn With Us!'
    })
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: 'PokerTvMain',
      section: 'Mid Video Banner',
      section_title: 'Learn With Us!'
    })

    navigation.navigate('PokerTV', { screen: 'Learn' })
  }

  if (store.AppStateStore.appSessionCount > 10) {
    return null
  }
  return (
    <CustomView testID='learn-with-us-container' style={styles.ParentContainer}>
      <CustomView testID='learn-with-us' style={styles.Container}>
        <CustomView>
          <CustomView style={styles.TitleContainer}>
            <CustomText style={styles.Title}>{translate('pokerTv.learnWithUs')}</CustomText>
          </CustomView>
          <CustomView style={styles.SubTitleContainer}>
            <CustomText style={styles.SubTitle}>{translate('pokerTv.aceTheGame')}</CustomText>
          </CustomView>
          <CustomTouchableOpacity style={styles.ButtonStyle} onPress={onPress}>
            <CustomText style={styles.ButtonText}>{translate('pokerTv.learnNow')}</CustomText>
            <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.white} />
          </CustomTouchableOpacity>
        </CustomView>
        <CustomView style={styles.ImageBackground}>
          <CustomView style={styles.ImageContainer}>
            <CustomImage resizeMode='contain' source={getImage('learn_widget_image')} style={styles.ImageStyle} />
          </CustomView>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})