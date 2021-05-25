import { observer } from 'mobx-react-lite'
import React, { useEffect } from 'react'
import { useStores } from '@models'
import { SpecialSeriesTabsNavigator } from '../../navigation/special-series-navigator'

interface SpecialSeriesProps {
    route: {
      params?: any
    }
}

export const SpecialSeries: React.FunctionComponent<SpecialSeriesProps> = observer((props) => {
  const store = useStores()
  const { params = { } } = props.route
  const { specialSeriesId = '1' } = params
  const { getProfileDetails } = store.UserStore
  const { prefix } = store.PokerSpecialSeriesStore

  useEffect(() => {
    (async () => {
      await getProfileDetails('Cashier', ['personal_info'])
      store.PokerSpecialSeriesStore.fetchSpecialSeries(specialSeriesId)
    })()
    return () => {
      store.PokerSpecialSeriesStore.setLoading(true)
    }
  }, [])

  return (
    <SpecialSeriesTabsNavigator prefix={prefix} specialSeriesId={specialSeriesId} />
  )
})
