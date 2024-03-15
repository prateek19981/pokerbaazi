import React, { memo, useCallback, useMemo, useState } from 'react'
import { SectionList } from 'react-native'
import { styles } from './app-inbox-tabs.styles'
import { CustomFastText, CustomPlotlineWidget, CustomView, GenericErrorLottie } from '@components'
import { AI_TOP_TAB_LABEL, APP_INBOX_MESSAGE_TYPE, DATE_GROUP, TAG } from '@constants'
import { useStores } from '@models'
import { AppInboxCarouselItem, AppInboxSimpleItem } from '../app-inbox/components'
import { images } from '@utils'
import { translate } from '@translate'
import { useFocusEffect, useIsFocused } from '@react-navigation/core'

export interface AppInboxTabsProps {
  route:{
    params:{
      tabLabel: AI_TOP_TAB_LABEL
    }
  }
}

const ListEmptyComponent = memo(({ heading, info }: { heading: string, info: string}) => {
  return (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={heading}
        errorDetailStyle={styles.ErrorDetail}
        info={info}
        errorInfoStyle={styles.ErrorInfo}
        lottieSource={images['image_no_notifications']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )
})

export const AppInboxTabs: React.FC<AppInboxTabsProps> = React.memo((props) => {
  const tabLabel = props?.route?.params?.tabLabel || ''
  const isFocused = useIsFocused()
  const store = useStores()
  const {
    promotionMessageList = [],
    myInboxMessageList = [],
    updatesMessageList = [],
    unreadCount = 0,
    setNewUnreadCount,
    setAllMessagesReadForTag,
  } = store.AppInboxStore || {}

  const [sectionData, setSectionData] = useState(null)
  const sectionTag = tabLabel === AI_TOP_TAB_LABEL.PROMOTIONS
    ? TAG.PROMOTIONS
    : tabLabel === AI_TOP_TAB_LABEL.MY_INBOX
      ? TAG.MY_INBOX
      : TAG.UPDATES

  const setInitialSectionData = useCallback(() => {
    const data = []
    switch (tabLabel) {
      case AI_TOP_TAB_LABEL.PROMOTIONS:
        promotionMessageList?.[DATE_GROUP.TODAY]?.length > 0 && data.push({ title: [DATE_GROUP.TODAY], data: promotionMessageList?.[DATE_GROUP.TODAY] })
        promotionMessageList?.[DATE_GROUP.YESTERDAY]?.length > 0 && data.push({ title: [DATE_GROUP.YESTERDAY], data: promotionMessageList?.[DATE_GROUP.YESTERDAY] })
        promotionMessageList?.[DATE_GROUP.OLDER]?.length > 0 && data.push({ title: [DATE_GROUP.OLDER], data: promotionMessageList?.[DATE_GROUP.OLDER] })
        break
      case AI_TOP_TAB_LABEL.MY_INBOX:
        myInboxMessageList?.[DATE_GROUP.TODAY]?.length > 0 && data.push({ title: [DATE_GROUP.TODAY], data: myInboxMessageList?.[DATE_GROUP.TODAY] })
        myInboxMessageList?.[DATE_GROUP.YESTERDAY]?.length > 0 && data.push({ title: [DATE_GROUP.YESTERDAY], data: myInboxMessageList?.[DATE_GROUP.YESTERDAY] })
        myInboxMessageList?.[DATE_GROUP.OLDER]?.length > 0 && data.push({ title: [DATE_GROUP.OLDER], data: myInboxMessageList?.[DATE_GROUP.OLDER] })
        break
      case AI_TOP_TAB_LABEL.UPDATES:
        updatesMessageList?.[DATE_GROUP.TODAY]?.length > 0 && data.push({ title: [DATE_GROUP.TODAY], data: updatesMessageList?.[DATE_GROUP.TODAY] })
        updatesMessageList?.[DATE_GROUP.YESTERDAY]?.length > 0 && data.push({ title: [DATE_GROUP.YESTERDAY], data: updatesMessageList?.[DATE_GROUP.YESTERDAY] })
        updatesMessageList?.[DATE_GROUP.OLDER]?.length > 0 && data.push({ title: [DATE_GROUP.OLDER], data: updatesMessageList?.[DATE_GROUP.OLDER] })
        break
      default:
        break
    }
    setSectionData(data)
  }, [tabLabel, unreadCount])

  useFocusEffect(React.useCallback(() => {
    setInitialSectionData()
    return () => {
      setNewUnreadCount(sectionTag)
      setAllMessagesReadForTag(sectionTag)
    }
  }, [tabLabel, isFocused]))

  const renderAppInboxItem = useCallback(({ item }) => {
    return item.type === APP_INBOX_MESSAGE_TYPE.CAROUSEL || item.type === APP_INBOX_MESSAGE_TYPE.CAROUSEL_IMAGE ? (
      <AppInboxCarouselItem inboxCarouselItem={item} />
    ) : (
      <AppInboxSimpleItem inboxSimpleItem={item} />
    )
  }, [tabLabel, sectionData])

  const keyExtractor = (item) => String(item?.id)

  const ListHeaderComponent = useMemo(() => (
  <CustomView style={styles.WidgetContainer}>
    <CustomPlotlineWidget testID={`app_inbox_${sectionTag}_header_1`} />
    <CustomPlotlineWidget testID={`app_inbox_${sectionTag}_header_2`} />
  </CustomView>
  ), [sectionTag])

  const heading =
    tabLabel === AI_TOP_TAB_LABEL.PROMOTIONS
      ? translate(`appInbox.noNotificationsPromotionsHeading`)
      : tabLabel === AI_TOP_TAB_LABEL.MY_INBOX
        ? translate(`appInbox.noNotificationsMyInboxHeading`)
        : translate(`appInbox.noNotificationsUpdatesHeading`)

  const info =
    tabLabel === AI_TOP_TAB_LABEL.PROMOTIONS
      ? translate(`appInbox.noNotificationsPromotionsInfo`)
      : tabLabel === AI_TOP_TAB_LABEL.MY_INBOX
        ? translate(`appInbox.noNotificationsMyInboxInfo`)
        : translate(`appInbox.noNotificationsUpdatesInfo`)

  return (
    <CustomView style={styles.ContainerStyle}>
      {sectionData ? (
        <SectionList
          sections={sectionData}
          renderItem={renderAppInboxItem}
          renderSectionHeader={({ section }) => (
            <CustomView style={styles.SectionHeaderContainer}>
              <CustomFastText style={styles.SectionHeaderTitle}>{section.title}</CustomFastText>
            </CustomView>
          )
        }
          style={styles.FlatlistStyle}
          keyExtractor={keyExtractor}
          stickySectionHeadersEnabled={false}
          ListEmptyComponent={<ListEmptyComponent heading={heading} info={info}/>}
          ListHeaderComponent={ListHeaderComponent}
          contentContainerStyle={styles.ContentContainerStyle}
          bounces={false}
        />
      ) : null}
    </CustomView>
  )
})
