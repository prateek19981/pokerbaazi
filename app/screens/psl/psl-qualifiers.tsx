import React, { FC, useCallback, useMemo, useRef } from 'react'
import { CustomFlatList, CustomImage, CustomText, CustomView } from '@components'
import { getImage } from '@assets'
import { styles } from './psl-home.styles'
import { QualifierItem } from './components/qualifier-item'
import { IPSLQualifier, useStores } from '@models'
import { DATE_FORMAT, getUnixTimeStamp } from '@services'
import { observer } from 'mobx-react-lite'
import { ListRenderItem } from 'react-native'
import { PSLFooter } from './components/psl-footer/psl-footer'
import { PslDisclaimer } from './components/psl-disclaimer/psl-disclaimer'
import { useNavigation } from '@react-navigation/core'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
interface HeaderProps {
  title: string
  subtitle: string
  isEmpty: boolean
}
interface EmptyListComponentProps {
  title: string
  subtitle: string
}
const ListHeaderComponent: FC<HeaderProps> = ({ title, subtitle, isEmpty }): React.JSX.Element | null => {
  if (isEmpty) return null
  return (
    <CustomView style={styles.QualifierHeadContainer}>
      <CustomText style={styles.QualifierHeadingText}>{title}</CustomText>
      <CustomText style={styles.QualifierDescriptionText}>{subtitle}</CustomText>

      <PslDisclaimer />
    </CustomView>
  )
}
const EmptyListComponent: FC<EmptyListComponentProps> = React.memo(({ title, subtitle }): React.JSX.Element => (
  <CustomView style={styles.EmptyListWrap}>
    <CustomImage source={getImage('psl_star_badge')} style={styles.EmptyListImage} />
    <CustomText style={styles.EmptyTextTitle}>{title}</CustomText>
    <CustomText style={styles.EmptyTextSubTitle}>{subtitle}</CustomText>
  </CustomView>
))

export const PSLQualifiers: FC = observer((): React.JSX.Element => {
  const store = useStores()
  const navigation = useNavigation()
  const { qualifierRegStartDateTime, pslHome  } = store.AppStaticConfigStore.pslConfig ?? {}
  const { currentQualifierIndex, qualifiersList = [] } = store.PSLStore ?? {}

  const { qualifierRegStartTimestamp } = useMemo(() => {
    const startTimeStamp = getUnixTimeStamp(qualifierRegStartDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
    return {
      qualifierRegStartTimestamp: startTimeStamp
    }
  }, [qualifierRegStartDateTime])

  const onTourneyPress = useRef((tourney: IPSLQualifier) => {
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        lobbyId: LOBBY_TYPE.TOURNEY,
        lobbyName: tourney.lobbyName,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        isNGE: tourney.isNGE
      }
    })
  }).current

  const renderItem: ListRenderItem<IPSLQualifier> = useCallback(
    ({ item, index }) => (
      <QualifierItem
        isCurrent={currentQualifierIndex === index}
        // TODO: - UPDATE WITH Index
        isDisabled={false}
        key={item?.tourneyName}
        item={item}
        regStartTimeStamp={index === 0 ? qualifierRegStartTimestamp : undefined}
        onTourneyPress={() => onTourneyPress(item)}
      />
    ),
    [currentQualifierIndex, onTourneyPress, qualifierRegStartTimestamp]
  )

  return (
    <>
      <CustomFlatList
        bounces={false}
        data={qualifiersList}
        ListEmptyComponent={<EmptyListComponent title={pslHome?.qualifierListEmptyHeading} subtitle={pslHome?.qualifierListEmptyDescription} />}
        ListHeaderComponent={
          <ListHeaderComponent isEmpty={qualifiersList.length === 0} title={pslHome?.qualifierInfoHeading} subtitle={pslHome?.qualifierInfoText} />
        }
        renderItem={renderItem}
        style={styles.QualifierListContainer}
        contentContainerStyle={styles.QualifierContainer}
      />
      <PSLFooter currentTab={1} />
    </>
  )
})
