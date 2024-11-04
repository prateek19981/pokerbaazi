import { CustomFastText, CustomLinearGradient, CustomSafeAreaView, ScreenHeader } from '@components'
import { IBlindStructure } from '@constants'
import { FlashList } from '@shopify/flash-list'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, Device } from '@utils'
import React, { FunctionComponent, JSX, useCallback, useRef } from 'react'
import { View } from 'react-native'

import { CURRENT_LEVEL_COLORS, ITEM_HEIGHT, LEVEL_COLORS, makeStyles, REBUY_LEVEL_COLORS } from './home-tourney-blinds-modal.styles'

export interface MainTourneyBlindsModalProps {
  route?: {
    params?: {
      stakeDetails: IBlindStructure[]
      currentLevel: string
      rebuyEndLevel: number
    }
  }
}

const TableHeader = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.HeaderBlind}>
      <View style={[styles.Column, styles.ColumnLevel]}>
        <CustomFastText style={styles.Minion}> Level</CustomFastText>
      </View>
      <View style={[styles.Column, styles.ColumnBlinds]}>
        <CustomFastText style={styles.Minion}> Blinds </CustomFastText>
      </View>
      <View style={[styles.Column, styles.ColumnAnte]}>
        <CustomFastText style={styles.Minion}> Ante</CustomFastText>
      </View>
      <View style={[styles.Column, styles.ColumnBlindsUp]}>
        <CustomFastText style={styles.Minion}> Blinds Up</CustomFastText>
      </View>
    </View>
  )
}

export const HomeTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = (props) => {

  const currentLevel = props.route?.params?.currentLevel || ''
  const rebuyEndLevel = props.route?.params?.rebuyEndLevel || 0
  const stakeDetails: IBlindStructure[] = (props.route?.params?.stakeDetails || [] as IBlindStructure[]) || [] as IBlindStructure[]

  const bigBlind = currentLevel ? Number((currentLevel as string).split('/')[1]) : 0
  const currentLevelDetailsIndex = stakeDetails?.findIndex((levelDetails) => levelDetails.bigBlind === bigBlind)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const scrollRef = useRef<FlashList<IBlindStructure>>(null)

  const renderItem = useCallback(({ item, index }) => {
    const isRebuyLevel = rebuyEndLevel > 0 && Number(item.level) === rebuyEndLevel
    const isCurrentLevel = currentLevelDetailsIndex === index
    return (
      <CustomLinearGradient
        colors={isCurrentLevel ? CURRENT_LEVEL_COLORS : isRebuyLevel ? REBUY_LEVEL_COLORS : LEVEL_COLORS}
        style={styles.TableItemContainer}
        angle={90}
        useAngle={true}
      >
        <View style={[styles.Column, styles.ColumnLevel]}>
          <CustomFastText style={styles.Paragraph}> {item.level}</CustomFastText>
        </View>
        <View style={[styles.Column, styles.ColumnBlinds]}>
          <CustomFastText style={styles.Paragraph}>
            {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
          </CustomFastText>
          {isRebuyLevel
            ? (
              <CustomFastText style={styles.SpecialLevelText}>
                {'(Final level for re-buys)'}
              </CustomFastText>
            )
            : null
          }
        </View>
        <View style={[styles.Column, styles.ColumnAnte]}>
          <CustomFastText style={styles.Paragraph}>
            {' '}
            {convertNumberToCommasKLC(item.ante, true, false, true)}
          </CustomFastText>
        </View>
        <View style={[styles.Column, styles.ColumnBlindsUp]}>
          <CustomFastText style={styles.Paragraph}>
            {' '}
            {item.levelPeriod}m
          </CustomFastText>
        </View>
        {isCurrentLevel || isRebuyLevel ? <View style={[styles.TableItemCurrentArrow, (isRebuyLevel && !isCurrentLevel) ? styles.TableItemCurrentArrowRebuy : {}]} /> : null}
        <View style={styles.ItemSeparator} />
      </CustomLinearGradient>
    )
  }, [rebuyEndLevel, currentLevelDetailsIndex])

  const scrollList = useCallback(() => {
    if (currentLevelDetailsIndex > 2 && scrollRef.current) {
      scrollRef.current.scrollToIndex({ index: currentLevelDetailsIndex - 1, animated: true })
    }
  }, [currentLevelDetailsIndex])

  const keyExtractor = (item: IBlindStructure): string =>
    `blind-level-${item.level}-${item.bigBlind}`

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? [] : []}>
      <ScreenHeader title={'Blind Structure'} isModal={true} />
      <View style={styles.ModalContainer}>
        <TableHeader />
        <View style={styles.ListContainer}>
          <FlashList
            ref={scrollRef}
            onLoad={scrollList}
            estimatedItemSize={ITEM_HEIGHT}
            data={stakeDetails}
            bounces={true}
            contentContainerStyle={styles.FlatListStyle}
            scrollEnabled={true}
            overScrollMode={'always'}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            ListEmptyComponent={() => (
              <View style={styles.Empty}>
                <CustomFastText>Blind Structure Not Found</CustomFastText>
              </View>
            )}
          />
        </View>
      </View>
    </CustomSafeAreaView>
  )
}
