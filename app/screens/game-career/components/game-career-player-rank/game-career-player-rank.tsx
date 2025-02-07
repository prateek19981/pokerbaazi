import { images } from '@utils'
import React, { FC, ReactElement, useEffect, useState, useRef, useMemo } from 'react'
import { ActivityIndicator } from 'react-native'
import Reanimated, { SlideInDown } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { CustomFlatList, CustomView, FilterSearchInput, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { GameCareerPlayerRankListItem } from './components/game-career-player-rank-list-item.tsx'
import { makeStyles } from './game-career-player-rank.styles.ts'

interface GameCareerPlayerRankProps {
  route: {
    params: {
      navigationFrom?: string
    }
  }
}

export const GameCareerPlayerRank: FC<GameCareerPlayerRankProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors, isDark)
  const [searchedText, setSearchedText] = useState<string>('')
  const { navigationFrom = '' } = props.route.params || {}
  const { skillScoreSearchUsers = [], skillScoreSearchUsersTotalCount = 0 } = store.MyCareerStore

  const isFirstRunRef = useRef(true)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [isEndLoading, setIsEndLoading] = useState<boolean>(false)

  const renderItem = ({ item }): ReactElement => <GameCareerPlayerRankListItem source = {navigationFrom} playerDetails={item}/>

  useEffect(() => {
    const timeoutDuration = isFirstRunRef.current ? 0 : 200

    const timeoutId = setTimeout(async () => {
      isFirstRunRef.current = false
      setIsLoading(true)
      await store.MyCareerStore.getSkillScoreSearchDetails(0, searchedText)
      setIsLoading(false)
    }, timeoutDuration)

    return (): void => {
      clearTimeout(timeoutId)
    }
  }, [searchedText, store.MyCareerStore])

  useEffect(() => (): void => store.MyCareerStore.clearSkillSearch(), [store.MyCareerStore])

  const onRefresh = async (): Promise<void> => {
    if (isLoading || isEndLoading || isRefreshing) return
    setIsRefreshing(true)
    await store.MyCareerStore.getSkillScoreSearchDetails(0, searchedText)
    setIsRefreshing(false)
  }

  const onEndReached = async (): Promise<void> => {
    if (isLoading || isEndLoading || isRefreshing) return
    if (skillScoreSearchUsersTotalCount > skillScoreSearchUsers.length) {
      setIsEndLoading(true)
      await store.MyCareerStore.getSkillScoreSearchDetails(1, searchedText)
      setIsEndLoading(false)
    }
  }

  const ListFooterComponent = (): ReactElement | null => (
    isEndLoading
      ? (
        <ActivityIndicator
          style={styles.ActivityIndicator}
          hidesWhenStopped={true}
          color={colors.palette.primaryColor}
          size='large'
        />)
      : null
  )

  const showEmptyStateValues =  useMemo(() => searchedText.length > 0 && searchedText.length < 3, [searchedText])

  const onEmptyList = (): ReactElement => <GenericErrorLottie
    detail={showEmptyStateValues ? '' : translate('emptyStateMessages.noSkillScoreAvailableTitle')}
    info={showEmptyStateValues ? '' : translate('emptyStateMessages.noSkillScoreAvailableDetails')}
    isLottie={false}
    isImage={!showEmptyStateValues}
    lottieSource={images.image_no_user}
    errorDetailStyle={styles.ErrorDetail}
    errorInfoStyle={styles.ErrorInfo}
  />

  const onSearchText = (enteredText: string): void => {
    setSearchedText(enteredText)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.SearchBoxContainer}>
        <ScreenHeader title={'Search & Compare'} backgroundColor={colors.palette.green} />
        <CustomView style={styles.SearchBox}>
          <FilterSearchInput
            testID={navigationFrom}
            isFilledClearIcon={true}
            clearButtonStyle={styles.SearchBoxStyle}
            inputTextStyle={styles.InputTextStyle}
            searchInputContainer={styles.SearchInputContainer}
            placeholder={'Search by username...'}
            onSearchFilter={onSearchText}
          />
        </CustomView>
      </CustomView>
      {isLoading
        ? <LoadProgress visible={true} containerStyle={styles.LoaderContainer}/> :
        <Reanimated.View style={styles.Container} entering={SlideInDown.springify().mass(0.42)}>
          <CustomFlatList
            style={styles.ListContainer}
            contentContainerStyle={styles.ListContentContainer}
            keyExtractor={(item) => item.userId.toString()}
            horizontal={false}
            data={skillScoreSearchUsers}
            renderItem={renderItem}
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.7}
            ListFooterComponent={ListFooterComponent}
            ListEmptyComponent={onEmptyList}
          />
        </Reanimated.View>
      }
    </CustomView>)
})
