import React, { FunctionComponent, useEffect } from 'react'
import { FlatList } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { DetailsItem } from '../../../../../personalised-targets-coins-ledger/components/details-item'

interface TargetClaimProps {
  targetId: string
}

export const TargetClaimDetail: FunctionComponent<TargetClaimProps> = observer((props) => {
  const store = useStores()
  const { targetId = 0 } = props
  const { coinsLedger, isLoadingClaimDetails } = store.PersonalisedTargetStore

  useEffect(() => {
    targetId && store.PersonalisedTargetStore.fetchCoinsLedger(targetId)
  }, [targetId])

  useEffect(() => {

    return () => {
      store.PersonalisedTargetStore.resetClaimDetails()
    }
  }, [])

  const renderItem = ({ item, index }) => {
    const isEnd = index === coinsLedger.length - 1
    return <DetailsItem {...item} index={index} isEnd={isEnd} />
  }

  return (
    <>
      {!isLoadingClaimDetails && (
        <FlatList
          keyExtractor={(item, index) => `${item.targetName}${index}`}
          data={coinsLedger}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </>
  )
})
