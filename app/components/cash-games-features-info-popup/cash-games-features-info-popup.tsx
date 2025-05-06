import { ImageType, getImage } from '@assets'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { StoreRef } from '@models'
import React, { JSX, memo, useCallback } from 'react'
import { View } from 'react-native'
import { LOBBY_TABLE_SPECIFICATIONS_KEY, LobbyFeatureSpecificationsInterface } from '../../screens/poker-tables/poker-modals/poker-modal-stats/components'
import { CustomFastText, CustomImage, CustomView } from '../custom-native-components'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { styles } from './cash-games-features-info-popup.styles'
import { useStores } from '@models'

interface IFeatureRowProps {
  feature: LobbyFeatureSpecificationsInterface
}

const FeatureRow = memo((props: IFeatureRowProps) => {
  const { feature } = props
  const isInteractiveRitEnabled = StoreRef.store?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
  const { isEvCashoutEnabled } = StoreRef.store?.AppStaticConfigStore?.evCashoutConfig || {}
  const { isSplashV2Enabled } = StoreRef.store?.AppStaticConfigStore?.splashThePotV2Config || {}

  if (!isInteractiveRitEnabled && feature.key === LOBBY_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES) {
    feature.title = 'Run It Twice'
    feature.icon = 'game_feature_icon_rit'
    feature.content = 'When two or more players involved in the hand are all-in and agree to “Run it Twice”, the remaining board will get dealt twice.'
    feature.contents = []
  }

  if (isSplashV2Enabled && feature.key === LOBBY_TABLE_SPECIFICATIONS_KEY.SPLASH) {
    feature.title = 'Splash 2.0'
    feature.icon = 'splash_v2_stats_icon'
    feature.content = 'Splash feature drops money directly onto your cash game tables randomly in real time. A specific percentage will be divided amongst all the active players before the action even starts.'
  }

  if (!isEvCashoutEnabled && feature.key === LOBBY_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT) return null

  return (
    <CustomView style={styles.InfoContainer}>
      <CustomView style={styles.FeatureIconContainer}>
        <CustomImage contentFit={'contain'} style={styles.FeatureIcon} source={getImage(feature.icon as ImageType)} />
      </CustomView>
      {feature.content
        ? (
          <CustomView style={styles.FeatureContentContainer}>
            <CustomFastText style={styles.FeatureTitle}>{feature.title}</CustomFastText>
            <CustomFastText style={styles.FeatureContent}>{feature.content}</CustomFastText>
          </CustomView>
        )
        : feature.contents?.length
          ? (
            <CustomView style={styles.FeatureContentsContainer}>
              {feature.contents?.map((content) => (
                <CustomView style={content.icon ? styles.FeatureContainer : {}} key={`${content.header}`}>
                  {content.icon ? <CustomImage source={getImage(content.icon)} style={styles.SubFeatureIcon} contentFit={'contain'} /> : null}
                  <CustomView style={styles.ParentContainer}>
                    <CustomFastText style={[styles.FeatureTitle, content.isSubHeader && styles.SubFeatureTitle]}>{content.header}</CustomFastText>
                    <CustomFastText style={styles.FeatureContent}>{content.description}</CustomFastText>
                  </CustomView>
                </CustomView>
              ))}
            </CustomView>
          )
          : null}
    </CustomView>
  )
})

const StatsItemSeparator = (): JSX.Element => <View style={styles.InfoContainerSeparator} />

const CashGamesFeaturesInfoPopup = memo(() => {
  const store = useStores()
  const lobbyFeatureSpecifications = store.AppStaticConfigStore?.lobbyFeatureSpecifications as LobbyFeatureSpecificationsInterface[]
  const lobbyFeatureSpecificationsV2 = store.AppStaticConfigStore?.lobbyFeatureSpecificationsV2 as LobbyFeatureSpecificationsInterface[]

  const { isNewEvIRitUiEnabled } = store.AppStaticConfigStore?.newEvIRitConfig || {}

  const renderItem = useCallback(({ item }) => <FeatureRow feature={item} />, [])

  return (
    <View style={styles.ParentContainer}>
      <View style={styles.HeaderContainer}>
        <CustomFastText style={styles.StatsHeader}>Features</CustomFastText>
      </View>
      <View style={styles.Container}>
        <BottomSheetFlatList
          data={isNewEvIRitUiEnabled ? lobbyFeatureSpecificationsV2 : lobbyFeatureSpecifications}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ContentContainer}
          ItemSeparatorComponent={StatsItemSeparator}
          scrollEnabled={true}
        />
      </View>
    </View>
  )
})

const BottomSheetData: BottomSheetDialogProps = {
  header: '',
  message: '',
  children: <CashGamesFeaturesInfoPopup />,
  enableDynamicSizing: false,
  snapPoints: [540],
  handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
  backgroundStyle: styles.BottomSheetBackgroundStyle,
  animationConfigs: { duration: 300 },
  containerStyle: styles.BottomSheetContainerStyle,
  handleComponent: null
}

export const onPressCashGamesFeaturesInfo = (): void => {
  StoreRef.store?.ToasterStore.showBottomSheetDialog(BottomSheetData)
}
