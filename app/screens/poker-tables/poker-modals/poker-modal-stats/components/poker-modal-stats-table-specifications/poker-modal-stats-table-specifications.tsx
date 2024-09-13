import React, { memo, useCallback, useRef, useState } from 'react'
import { CustomFastText, CustomImage, CustomView, Icon } from '@components'
import { styles } from './poker-modal-stats-table-specifications.styles'
import { colors } from '@theme'
import { PokerTableType, useStores } from '@models'
import Accordion from 'react-native-collapsible/Accordion'
import {
  State,
  ExtraInfoProps,
  TABLE_SPECIFICATION_STATUS,
  TableSpecificationInterface,
  TableSpecificationsProps
} from './poker-modal-stats-table-specifications.props'
import { getTableSpecifications } from '../../poker-modal-stats-utils'
import { getImage } from '@assets'

const ExtraInfo: React.FC<ExtraInfoProps> = (props) => {
  const { extraInfoData } = props

  return (
    <>
      {Object.keys(extraInfoData).map((itemKey, index) => (
        <CustomView key={itemKey} style={[styles.ExtraInfoRow, index !== 0 && styles.ExtraInfoMarginTop]}>
          <CustomFastText style={styles.ExtraInfoKey}>{`${extraInfoData[itemKey].key}:`}</CustomFastText>
          <CustomFastText style={styles.ExtraInfoValue}>{extraInfoData[itemKey].value}</CustomFastText>
        </CustomView>
      ))}
    </>
  )
}

export const PokerModalStatsTableSpecifications: React.FC<TableSpecificationsProps> = memo(() => {
  const [activeSections, setActiveSections] = useState<Array<number>>([])
  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType
  const gameState = table?.c?.gameState
  const chipsOffloadEnabled = store.AppStaticConfigStore?.gameTableConfig?.chipsOffloadEnabled
  const state = { ...gameState, chipsOffloadEnabled } as State

  const data = useRef(getTableSpecifications(state)).current

  const renderHeader = useCallback(
    (section: TableSpecificationInterface, index: number, isActive: boolean) => {
      const currentActiveSection = activeSections[0] ?? -1
      const bottomBorderWidthFlg = !isActive && index !== data.length - 1 && index !== currentActiveSection - 1
      const customBottomWidthStyle = bottomBorderWidthFlg ? styles.BottomBorderStyle : {}

      const toggleIcon = isActive ? 'table-arrow-up' : 'table-arrow-down'

      return (
        <CustomView style={isActive && styles.ActiveFeatureItemContainer}>
          <CustomView style={[styles.FeatureItemContainer, customBottomWidthStyle]}>
            <CustomView style={styles.FlexRow}>
              <CustomView style={styles.FeatureIconContainer}>
                <CustomImage contentFit={'contain'} source={getImage(section?.icon)} style={styles.FeatureIcon} />
              </CustomView>
              <CustomFastText style={styles.FeatureNameText}>{section?.title}</CustomFastText>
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
    [data, activeSections]
  )

  const renderContent = useCallback((section: TableSpecificationInterface) => (
    <CustomView style={styles.ActiveSectionContainer}>
      <CustomView style={styles.ActiveSectionInfoContainer}>
        {section?.extraInfo && section.status === TABLE_SPECIFICATION_STATUS.ACTIVE
          ? (
            <CustomView style={styles.SectionExtraInfoContainer}>
              <ExtraInfo extraInfoData={section?.extraInfo || {}} />
            </CustomView>
          )
          : null}
        {section?.content
          ? <CustomFastText style={styles.ActiveSectionInfoText}>
            {section?.content}
          </CustomFastText>
          : null}
        {section.contents?.length
          ? <CustomView style={styles.ContentsContainer}>
            {section.contents?.map(content => <CustomView key={content.header}>
              <CustomFastText style={[styles.ActiveSectionInfoText, styles.ActiveSectionInfoHeader]}>{content.header}</CustomFastText>
              <CustomFastText style={[styles.ActiveSectionInfoText, styles.ActiveSectionDescText]}>{content.description}</CustomFastText>
            </CustomView>)}
          </CustomView>
          : null}
      </CustomView>
    </CustomView>
  ), [])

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
