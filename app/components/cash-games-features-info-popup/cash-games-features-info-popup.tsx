import { getImage } from '@assets'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { StoreRef } from '@models'
import React, { JSX, memo, useCallback } from 'react'
import { View } from 'react-native'
import { TABLE_SPECIFICATIONS, TableSpecificationInterface } from '../../screens/poker-tables/poker-modals/poker-modal-stats/components'
import { LobbyFeatureSpecificationsData } from '../../screens/poker-tables/poker-modals/poker-modal-stats/poker-modal-stats-utils'
import { CustomFastText, CustomImage, CustomView } from '../custom-native-components'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { styles } from './cash-games-features-info-popup.styles'

interface IFeatureRowProps {
  feature: TableSpecificationInterface
}

const FeatureRow = memo((props: IFeatureRowProps) => {
  const { feature } = props

  const isInteractiveRitEnabled = StoreRef.store?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
  if (!isInteractiveRitEnabled && feature.key === TABLE_SPECIFICATIONS.RUN_IN_TWICE.key) {
    feature.title = 'Run It Twice'
    feature.icon = 'game_feature_icon_rit'
    feature.extraInfo = null
    feature.content = 'When two or more players involved in the hand are all-in and agree to “Run it Twice”, the remaining board will get dealt twice.'
    feature.contents = []
  }

  return (
    <CustomView style={styles.InfoContainer}>
      <CustomView style={styles.FeatureIconContainer}>
        <CustomImage contentFit={'contain'} style={styles.FeatureIcon} source={getImage(feature.icon)} />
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
                <CustomView key={`${content.header}`}>
                  <CustomFastText style={[styles.FeatureTitle, content.isSubHeader && styles.SubFeatureTitle]}>{content.header}</CustomFastText>
                  <CustomFastText style={styles.FeatureContent}>{content.description}</CustomFastText>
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
  const renderItem = useCallback(({ item }) => <FeatureRow feature={item} />, [])

  return (
    <View style={styles.ParentContainer}>
      <View style={styles.HeaderContainer}>
        <CustomFastText style={styles.StatsHeader}>Features</CustomFastText>
      </View>
      <View style={styles.Container}>
        <BottomSheetFlatList
          data={LobbyFeatureSpecificationsData}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ContentContainer}
          ItemSeparatorComponent={StatsItemSeparator}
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
