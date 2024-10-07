import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { config } from '@config'
import { getNewFirebaseToken } from '../account-api'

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
  return fetch(`${config.TOURNEY_LIST_API.baseUrl}${config.TOURNEY_LIST_API.graphQlEndpoint}?opname=${operationName}`, options)
}

export const apolloClient = new ApolloClient({
  link: new HttpLink({ fetch: customFetch }),
  cache: new InMemoryCache()
})

export * from '@apollo/client'
