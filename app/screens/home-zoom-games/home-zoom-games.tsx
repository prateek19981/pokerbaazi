import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Text } from 'react-native'
interface HomeZoomProps{}
export const HomeZoomGames:FunctionComponent<HomeZoomProps> = observer((props) => {
  const store = useStores()
  const { isLoading, isFailed, fetch, list } = store.HomeZoomGames
  console.log(list, 'zoom list')
  useEffect(() => {
    fetch()
  }, [])
  return (
    <Text>Zoom</Text>
  )
})
