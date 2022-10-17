import React, { FunctionComponent, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList } from 'react-native'

import { useStores } from '@models'

import { DetailsItem } from '../../../../personalised-targets-coins-ledger/components/details-item'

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

  const listKeyExtractor = useRef((item, index) => `${item.targetName}${index}`).current

  return (
    <>
      {!isLoadingClaimDetails && (
        <FlatList
          keyExtractor={listKeyExtractor}
          data={coinsLedger}
          renderItem={renderItem}
        />
      )}
    </>
  )
})
