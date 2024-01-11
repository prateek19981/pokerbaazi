import { CustomText, CustomTouchableOpacity, CustomView, Icon, Tooltip } from '@components'
import React, { useCallback } from 'react'
import { colors } from '@theme'
import { useStores } from '@models'
import { View } from 'react-native'
import { translate } from '@translate'
import { badBeatCounterToolTipProps, BAD_BEAT_GRADIENT_COLORS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from './bad-beat-list-with-header.styles'
import { BadBeatHandInfoCard } from '../bad-beat-hand-info-card/bad-beat-hand-info-card'
import { BadBeatHandListHeader } from '../bad-beat-hand-list-header/bad-beat-hand-list-header'
import { BadBeatListEmptyComponent } from '../bad-beat-list-empty-component/bad-beat-list-empty-component'
import { TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'

interface BadBeatListWithHeaderProps {
  headerTitle: string
  subtitle?: string
  listData: Array<any>
  isUserBadBeats?: boolean
  displayViewAll?: boolean
  handlePressViewAll?: () => void
  showAdditionalHeader?: boolean
}

export const BadBeatListWithHeader: React.FC<BadBeatListWithHeaderProps> = ({
  headerTitle,
  subtitle,
  listData,
  isUserBadBeats = false,
  displayViewAll = false,
  handlePressViewAll,
  showAdditionalHeader = false,
}) => {
  const store = useStores()
  const navigation = useNavigation()
  const { selectedBadBeatType } = store.BadBeatCounterStore

  const handleGivenPress = () => {
    if (selectedBadBeatType !== 'given') {
      store.BadBeatCounterStore.setSelectedBadBeatTypeAndList('given')
    }
  }

  const handleReceivedPress = () => {
    if (selectedBadBeatType !== 'received') {
      store.BadBeatCounterStore.setSelectedBadBeatTypeAndList('received')
    }
  }

  const ListEmptyComponent = () => (
    <BadBeatListEmptyComponent selectedBadBeatType={selectedBadBeatType} onPressPlayNowButton={onPressPlayNow} />
  )

  const onPressPlayNow = () => {
    navigation.navigate('Home')
  }

  const renderPopover = () => {
    trackEventCleverTapWithJustExtraParams(
      TRACK_EVENTS.BAD_BEAT_INFO_ICON_CLICKED,
      store.AuthStore,
      { tool_tip: translate(`badBeatCounter.myBadBeatToolTipHint`) },
      true,
      false,
    )
    return (
      <CustomView style={styles.ToolTipContentContainer}>
        <CustomText style={styles.ToolTipContent}>{translate(`badBeatCounter.myBadBeatToolTipHint`)}</CustomText>
      </CustomView>
    )
  }

  const renderBadBeatHandInfo = useCallback(
    ({ item, index }) => {
      return (
        <BadBeatHandInfoCard
          key={`Bad-Beat-Item-${index}`}
          data={item}
          isUserBadBeats={isUserBadBeats}
          index={index}
          selectedBadBeatType={selectedBadBeatType}
        />
      )
    },
    [selectedBadBeatType, isUserBadBeats],
  )

  return (
    <LinearGradient colors={BAD_BEAT_GRADIENT_COLORS} style={styles.ListContainer}>
      <View style={styles.BadBeatsHeaderContainer}>
        <View style={showAdditionalHeader ? styles.BadBeatsHeaderTitleContainer : styles.BadBeatsHeaderTitleContainerWithSubheading}>
          <View style={styles.FlexRow}>
            <CustomText style={styles.BadBeatsHeaderTitle}>{headerTitle}</CustomText>
            {showAdditionalHeader && (
              <Tooltip
                skipAndroidStatusBar={true}
                containerStyle={styles.DropDownContainer}
                backgroundColor={colors.palette.blueA62}
                overlayColor={colors.palette.transparent}
                popover={renderPopover()}
                closeOnlyOnBackdropPress={true}
                height={badBeatCounterToolTipProps.toolTipHeight}
                width={badBeatCounterToolTipProps.toolTipWidth}
              >
                <CustomView style={styles.ToolTipIcon}>
                  <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
                </CustomView>
              </Tooltip>
            )}
          </View>
          {!!displayViewAll && (
            <CustomTouchableOpacity onPress={handlePressViewAll} testID="view_last_20">
              <CustomText style={styles.ViewAll}>{translate('badBeatCounter.viewRecentBadBeats')}</CustomText>
            </CustomTouchableOpacity>
          )}
        </View>
        {!!subtitle && <CustomText style={styles.BadBeatsHeaderSubtitle}>{subtitle}</CustomText>}
        {showAdditionalHeader && (
          <BadBeatHandListHeader onGivenPress={handleGivenPress} onReceivedPress={handleReceivedPress} selected={selectedBadBeatType} />
        )}
      </View>
      {listData?.length > 0 ? (
        listData?.map((item: any, index: number) => {
          return renderBadBeatHandInfo({ item, index })
        })
      ) : (
        <ListEmptyComponent />
      )}
    </LinearGradient>
  )
}
