import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { StoreRef } from '@models'
import { getNewFirebaseToken } from '../account-api'

const TOURNEY_LISTING_PATH = '/graphql/v2/listing'

type RequestOptionsType = RequestInit & {
  headers?: HeadersInit & {
    Authorization?: string
  }
}

const customFetch = async (_uri: RequestInfo | URL, options?: RequestOptionsType): Promise<Response> => {
  const { operationName } = options?.body ? JSON.parse(String(options.body)) : {}
  const token = await getNewFirebaseToken(false)

  if (options?.headers) {
    options.headers.Authorization = token ? `Bearer ${token}` : ''
  }

  return fetch(`${StoreRef.store?.AppStateStore.ngeEnvironmentTourney.apiUrl}${TOURNEY_LISTING_PATH}?opname=${operationName}`, options)
}

export const apolloClient = new ApolloClient({
  link: new HttpLink({ fetch: customFetch }),
  cache: new InMemoryCache()
})

export * from '@apollo/client'
