import PaymentModel, { PaymentModes, PaymentMethods } from './payment-store'
import { CardStore } from './payment-method-store'

export { PaymentModel, PaymentModes, PaymentMethods }
export type CardStoreType = typeof CardStore.Type;
export type PaymentStoreType = typeof PaymentModel.Type;
