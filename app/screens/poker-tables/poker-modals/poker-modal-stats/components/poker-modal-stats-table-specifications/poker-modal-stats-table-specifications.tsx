import React, { FC, memo, useCallback, useRef, useState } from 'react'
import { CustomFastText, CustomImage, CustomLottieView, CustomTouchableOpacity, CustomView, Icon, Tooltip } from '@components'
import { styles } from './poker-modal-stats-table-specifications.styles'
import { colors } from '@theme'
import { PokerTableType, useStores } from '@models'
import Accordion from 'react-native-collapsible/Accordion'
import {
  State,
  ExtraInfoProps,
  TABLE_SPECIFICATION_STATUS,
  TableSpecificationInterface,
  TableSpecificationsProps,
  POKER_TABLE_SPECIFICATIONS_KEY
} from './poker-modal-stats-table-specifications.props'
import { getTableSpecifications } from '../../poker-modal-stats-utils'
import { ImageType, Lotties, getImage } from '@assets'
import { InfoType, PokerGameUtils } from '../../../../poker-table-main/utils'

const ExtraInfo: FC<ExtraInfoProps> = (props) => {
  const { extraInfoData, showNewTag = false, isMinPot = false, isUpperThreshold = false } = props

  const notExtraInfo = isMinPot || isUpperThreshold

  return (
    <>
      {Object.keys(extraInfoData).map((itemKey, index) => (
        <CustomView key={itemKey} style={[styles.ExtraInfoRow, index !== 0 && styles.ExtraInfoMarginTop]}>
          <CustomView style={styles.CombinedInfoKey}>
            <CustomFastText style={styles.ExtraInfoKey}>{extraInfoData[itemKey].key}</CustomFastText>
            {notExtraInfo && extraInfoData[itemKey].desc
              ? (
                <Tooltip
                  skipAndroidStatusBar={true}
                  pointerColor={colors.palette.grey744}
                  containerStyle={styles.ExtraInfoView}
                  backgroundColor={colors.palette.grey744}
                  overlayColor={colors.palette.transparent}
                  popover={<CustomFastText style={styles.ExtraInfoText}>{extraInfoData[itemKey].desc}</CustomFastText>}
                >
                  <Icon style={styles.ExtraInfoIcon} name={'info-icon-big'} color={colors.sideDrawerLabelColorV2} size={14} />
                </Tooltip>

              )
              : <CustomFastText style={styles.ExtraInfoKey}>:</CustomFastText>
            }
            {showNewTag
              ? (
                <CustomView style={styles.NewTagLottieContainer}>
                  <CustomLottieView source={Lotties.NewTag} style={styles.NewTagLottie} autoPlay={true} loop={true} />
                </CustomView>
              )
              : null}
          </CustomView>
          <CustomFastText style={styles.ExtraInfoValue}>{extraInfoData[itemKey].value}</CustomFastText>
        </CustomView>
      ))}
    </>
  )
}

export const PokerModalStatsTableSpecifications: FC<TableSpecificationsProps> = memo((props) => {
  const { sharedComponents } = props

  const [activeSections, setActiveSections] = useState<Array<number>>([])
  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType
  const gameState = table?.c?.gameState
  const chipsOffloadEnabled = store.AppStaticConfigStore?.gameTableConfig?.chipsOffloadEnabled
  const isInteractiveRitEnabled = store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled ?? false
  const pokerTableSpecifications = store.AppStaticConfigStore?.pokerTableSpecificationsV2?.specifications as TableSpecificationInterface[] ?? []
  const isEvCashoutEnabled = store.AppStaticConfigStore?.evCashoutConfig?.isEvCashoutEnabled ?? false
  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}
  const isNewEvIRitUiEnabled = store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled ?? false

  const state = { ...gameState, chipsOffloadEnabled, isInteractiveRitEnabled, isEvCashoutEnabled, isNewEvIRitUiEnabled } as State

  const data = useRef(getTableSpecifications(pokerTableSpecifications, state)).current

  const handlePressKnowMore = useCallback((key?: InfoType) => {
    if (key) {
      sharedComponents.stats?.current?.hide()
      PokerGameUtils.showInfoPopup(sharedComponents, null, table, key)
    }
  }, [table])

  const displayNewDot = useRef((section: TableSpecificationInterface, isActive?: boolean): boolean => {
    const showNewDot = (isNewEvIRitUiEnabled
      && section.isNewSpecification
      && new Date(store.AppStaticConfigStore?.newEvIRitConfig?.newSpecsDeadlineDate).getTime() >= Date.now()
      && section.status === TABLE_SPECIFICATION_STATUS.ACTIVE
      && section.upperThreshold
      && ((section.key === POKER_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES
        && store.AppStateStore?.showNewIRitConfig)
        || (section.key === POKER_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT
          && store.AppStateStore?.showNewEvConfig))) ?? false

    if (showNewDot && section.upperThreshold && isActive) {
      if (section.key === POKER_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES && store.AppStateStore?.showNewIRitConfig) {
        store.AppStateStore?.setShowNewIRitConfig(false)
      } else if (section.key === POKER_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT && store.AppStateStore?.showNewEvConfig) {
        store.AppStateStore?.setShowNewEvConfig(false)
      }
    }

    return showNewDot
  }).current

  const renderHeader = useCallback(
    (section: TableSpecificationInterface, index: number, isActive: boolean) => {
      const currentActiveSection = activeSections[0] ?? -1
      const bottomBorderWidthFlg = !isActive && index !== data.length - 1 && index !== currentActiveSection - 1
      const customBottomWidthStyle = bottomBorderWidthFlg ? styles.BottomBorderStyle : {}

      const toggleIcon = isActive ? 'table-arrow-up' : 'table-arrow-down'

      if (!isInteractiveRitEnabled && section.key === POKER_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES) {
        section.title = 'Run It Twice'
        section.icon = 'game_feature_icon_rit'
        section.extraInfo = null
        section.content = 'When two or more players involved in the hand are all-in and agree to “Run it Twice”, the remaining board will get dealt twice.'
        section.contents = []
      }

      if (isSplashV2Enabled && section.key === POKER_TABLE_SPECIFICATIONS_KEY.SPLASH) {
        section.title = 'Splash 2.0'
        section.icon = 'splash_v2_stats_icon'
        section.extraInfo = {
          SHARED_PERCENTAGE: {
            key: 'Shared Splash',
            value: `${gameState?.ngeGameConfig?.splashSharedPercentage || 0}%`
          }
        }
        section.content = 'Splash feature drops money directly onto your cash game tables randomly in real time.'
        section.knowMore = {
          key: InfoType.SPLASH_THE_POT_V2
        }
      }

      if (!isEvCashoutEnabled && section.key === POKER_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT) return <></>

      return (
        <CustomView style={isActive && styles.ActiveFeatureItemContainer}>
          <CustomView style={[styles.FeatureItemContainer, customBottomWidthStyle]}>
            <CustomView style={styles.FlexRow}>
              <CustomView style={styles.FeatureIconContainer}>
                <CustomImage contentFit={'contain'} source={getImage(section?.icon as ImageType)} style={styles.FeatureIcon} />
              </CustomView>
              <CustomFastText style={styles.FeatureNameText}>{section?.title}</CustomFastText>
              {displayNewDot(section, isActive) && !isActive ? <CustomView style={styles.NewDot} /> : null}
            </CustomView>
            <CustomView style={styles.FlexRow}>
              <CustomView
                style={[
                  styles.FeatureStatus,
                  section?.status === TABLE_SPECIFICATION_STATUS.ACTIVE ? styles.ActiveFeatureStatus : styles.InActiveFeatureStatus
                ]}
              >
                <CustomFastText
                  style={[
                    styles.FeatureStatusText,
                    section?.status === TABLE_SPECIFICATION_STATUS.ACTIVE ? styles.ActiveStatusText : styles.InActiveStatusText
                  ]}
                >
                  {section?.status}
                </CustomFastText>
              </CustomView>
              <Icon name={toggleIcon} size={10} style={styles.DownArrow} color={colors.palette.white} />
            </CustomView>
          </CustomView>
        </CustomView>
      )
    },
    [data, activeSections, isInteractiveRitEnabled]
  )

  const renderContent = useCallback(
    (section: TableSpecificationInterface) => (
      <CustomView style={styles.ActiveSectionContainer}>
        <CustomView style={styles.ActiveSectionInfoContainer}>
          {(section?.extraInfo || section?.potInfo) && section.status === TABLE_SPECIFICATION_STATUS.ACTIVE
            ? (
              <CustomView style={styles.SectionExtraInfoContainer}>
                {section?.extraInfo
                  ? (
                    <ExtraInfo extraInfoData={section?.extraInfo} />
                  )
                  : null}
                {section.potInfo
                  ? (
                    <ExtraInfo
                      extraInfoData={section.potInfo}
                      isMinPot={true}
                    />
                  )
                  : null}
                {section.upperThreshold
                  ? (
                    <ExtraInfo
                      extraInfoData={section.upperThreshold}
                      isUpperThreshold={true}
                      showNewTag={displayNewDot(section)}
                    />
                  )
                  : null}
              </CustomView>
            )
            : null}
          {section?.content
            ? (
              <CustomView style={styles.ContentsContainer}>
                <CustomFastText style={styles.ActiveSectionInfoText}>{section?.content}</CustomFastText>
              </CustomView>
            )
            : null}
          {section.contents?.length
            ? (
              <CustomView style={styles.ContentsContainer}>
                {section.contents?.map((content, index) => (
                  <CustomView key={`${index}-${content.header}`}>
                    {content.header
                      ? (
                        <CustomFastText style={[styles.ActiveSectionInfoText, styles.ActiveSectionInfoHeader]}>{content.header}</CustomFastText>
                      )
                      : null}
                    <CustomFastText style={styles.ActiveSectionInfoText}>{content.description}</CustomFastText>
                  </CustomView>
                ))}
              </CustomView>
            )
            : null}
          {section?.knowMore
            ? (
              <CustomTouchableOpacity
                activeOpacity={0.8}
                onPress={() => handlePressKnowMore(section.knowMore?.key)}
                style={styles.SectionKnowMoreContainer}
              >
                <CustomFastText style={styles.KnowMoreText}>Know More</CustomFastText>
              </CustomTouchableOpacity>
            )
            : null}
        </CustomView>
      </CustomView>
    ),
    []
  )

  return (
    <CustomView style={styles.SpecificationsContainer}>
      <Accordion
        sections={data}
        activeSections={activeSections}
        renderHeader={renderHeader}
        renderContent={renderContent}
        onChange={setActiveSections}
        underlayColor={'transparent'}
        renderAsFlatList={false}
        sectionContainerStyle={styles.SectionContainerStyle}
      />
    </CustomView>
  )
})
