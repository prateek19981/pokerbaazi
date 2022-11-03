import { images } from '@utils'

export enum Statuses {
  All_In = 'all_in'
}

export const statuses: { [key: string]: any } = {
  [Statuses.All_In]: images['image_status_all_in']
}
