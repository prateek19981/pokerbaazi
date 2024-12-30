import { getImage } from '@assets'
import { CustomFlashList, CustomImage, CustomText, CustomView, PTCompletedTargetItem } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React, { useEffect, useRef, useState } from 'react'
import { makeStyles } from './pt-completed-targets.styles'

export const PTCompletedTargetsList = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [targetsList, setTargetsList] = useState([])

  useEffect(() => {
    (async () => {
      const result = await store.PersonalisedTargetStoreV2.getPersonalisedTargets('completed')
      setTargetsList(result?.completedTargets)
      setIsLoading(false)
    })()
  }, [])

  const EmptyView = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomImage resizeMode={'contain'} style={styles.EmptyViewIcon} source={getImage('image_target_illustration')} />
      <CustomText style={styles.EmptyViewDetail}>{'No Completed Missions'}</CustomText>
      <CustomText style={styles.EmptyViewInfo}>{'Play games, complete missions and earn rewards.'}</CustomText>
    </CustomView>
  )

  const renderItem = ({ item }) => (
    <PTCompletedTargetItem targetData={item} containerStyle={styles.ItemContainer} />
  )

  const listKeyExtractor = useRef((_, index) => `target-summary-${index}`).current

  return (
    <>
      {!targetsList?.length && !isLoading
        ? <>{EmptyView()}</>
        : <CustomFlashList
          keyExtractor={listKeyExtractor}
          // stickyHeaderIndices={[2]}
          data={targetsList}
          // isRefreshing={isRefreshing}
          renderItem={renderItem}
          contentContainerStyle={styles.ListContentContainer}
          containerStyle={styles.Container}
          // ListEmptyComponent={EmptyView}
          // onRefresh={onRefresh}
          isLoading={isLoading}
          // refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh}/>}
        />
      }
    </>
  )
}