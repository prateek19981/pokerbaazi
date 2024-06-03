import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { config } from '@config'
import { getNewFirebaseToken } from '../account-api'

const cache = new InMemoryCache()

export const REFRESH_TOKEN_TIME = 59 * 60 * 1000

const customFetch = async (uri, options) => {
  const { operationName } = JSON.parse(options.body)
  const token = await getNewFirebaseToken()
  options.headers.Authorization = token ? `Bearer ${token}` : ''
  return fetch(`${config.TOURNEY_LIST_API.baseUrl}${config.TOURNEY_LIST_API.graphQlEndpoint}?opname=${operationName}`, options)
}

const httpLink = new HttpLink({ fetch: customFetch })

export const client = new ApolloClient({
  link: httpLink,
  cache
})
