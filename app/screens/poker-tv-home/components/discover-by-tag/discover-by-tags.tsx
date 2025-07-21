import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import {
  CustomText,
  CustomView,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomTouchableOpacity
} from '@components'

import { styles } from './discover-by-tags.styles'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export interface DiscoverByTagProps {
  tags?: []
  configData?: ObjectType
  testID?: string
  sectionTitle?: string
  screenName: string
}

const Tag: React.FC<{ item;testID;logEvent }> = ({ item, testID, logEvent }) => {
  const navigation = useNavigation()
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab

  const handlePress = (): void => {
    logEvent?.(item?.name)
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item.id,
      title: item?.name,
      groupType: 'tag',
      from: selectedTab
    }))
  }
  return (
    <CustomPressable
      testID={testID}
      key={item?.id}
      style={styles.CardContainer}
      onPress={handlePress}
      useRn={Device.isIOS}
      animated={Device.isIOS}
      activeOpacity={0.6}
    >
      <CustomView style={styles.TagContainer}>
        {item?.thumbnailUrl ? <CustomImage source={{ uri: item?.thumbnailUrl }} style={styles.icon} /> : null}
        <CustomText style={styles.TagText}>{item.name}</CustomText>
      </CustomView>
    </CustomPressable>
  )
}

export const DiscoverByTag: React.FunctionComponent<DiscoverByTagProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const { tags = [], configData, sectionTitle, testID, screenName = '' } = props
  const backgroundUrl = configData?.backgroundImageUrl || ''
  const logEvent = (title: string): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: screenName,
      tag_name: title
    })
    trackEventCleverTap(TRACK_EVENTS.TAG_CLICKED, store.AuthStore, {
      source: screenName,
      tag_name: title,
      section: sectionTitle
    })
  }
  const onPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_SEARCH_CLICKED, store?.AuthStore, {
      source: screenName,
      button: 'explore_more'
    })
    navigation.dispatch(StackActions.push('PokerTvDiscover', { navigationFrom: store.PokerTvStore?.selectedTab }))
  }

  if (tags.length === 0)  return null
  return (
    <CustomImageBackground
      testID={testID}
      style={backgroundUrl === '' ? styles.MediaContainerWithoutBackground : styles.MediaBackgroundContainer}
      source={{ uri: backgroundUrl as string }}
      resizeMode={'stretch'} >
      <CustomView style={styles.Header}>
        <CustomText numberOfLines={1} testID={`${testID}-title`} style={styles.Title}>{sectionTitle}</CustomText>
      </CustomView>
      <CustomView style={styles.Container}>
        {tags.map((item, index) => <Tag key={`${testID}-${index}`} testID={`${testID}-${index}`} logEvent={logEvent} item={item}/>)}
      </CustomView>
      <CustomTouchableOpacity style={styles.ButtonStyle} onPress={onPress}>
        <CustomText style={styles.ButtonTextStyle}>Explore More</CustomText>
      </CustomTouchableOpacity>
    </CustomImageBackground>
  )
})
