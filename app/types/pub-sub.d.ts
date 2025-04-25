type PubSubEventCallbackType = (channelName: string, eventName: string, data: ObjectType) => void

type PubSubEventType = {
  channelName: string
  eventName: string
  channel: string
  data: object | string
}
