import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'

export interface ILazyLoadedModalWrapperRef {
  show: (...args) => void
  hide: (...args) => void
  isVisible: () => boolean
}

export interface ILazyLoadedModalWrapperProps {
  onShow?: (...args) => void
  onHide?: (...args) => void
}

export interface ILazyLoadedModalChildProps {
  hide: () => void
  visible: boolean
  onModalUnmount: () => void
}

/**
 * @requires - Extend `ILazyLoadedModalChildProps` with your existing ModalComponent to consume `onModalUnmount` and pass it to `onModalHide` prop to `SwipeModal` component.
 * @param ModalComponent - A forwardRef component typically exposing a show and hide call directly(via useImperativeHandler) or indirectly(consumed ref passedOn to another component like SwipeModal)
 * @param needCustomShow - Set this to true, if your ModalComponent provides a custom show call through a useImperativeHandler.
 */
export const createLazyLoadedModal = <P, R extends ILazyLoadedModalWrapperRef>(
  ModalComponent: React.ComponentType<P>,
  needCustomShow?: boolean
) => {
  type WrapperProps = Omit<P & ILazyLoadedModalWrapperProps, keyof ILazyLoadedModalChildProps>

  const LazyLoadedSwipeModal = forwardRef<R, WrapperProps>((props, ref) => {
    const { onHide, onShow, ...restProps } = props as WrapperProps
    const [visible, setVisible] = useState(false)
    const compRef = useRef<ILazyLoadedModalWrapperRef>(null)
    const prevShowArgs = useRef<any[]>([])

    const _onModalUnmount = useRef(() => {
      if (onHide) {
        onHide()
      }
      setVisible(false)
    }).current

    const _hide = useRef((...args) => {
      compRef.current?.hide?.(...args)
    }).current

    const _show = useRef((...args) => {
      if (onShow) {
        onShow(...args)
      }
      if (args?.length) {
        prevShowArgs.current = [...args]
      } else {
        prevShowArgs.current = []
      }
      setVisible(true)
    }).current

    const _isVisible = (): boolean => visible

    useImperativeHandle(ref, () => ({ ...(compRef.current ?? {}), show: _show, hide: _hide, isVisible: _isVisible }) as R)

    if (needCustomShow) {
      useEffect(() => {
        if (visible) {
          compRef.current?.show?.(...prevShowArgs.current)
        }
      }, [visible])
    }

    if (!visible) return <></>
    return <ModalComponent {...(restProps as P)} ref={compRef} visible hide={_hide} onModalUnmount={_onModalUnmount} />
  })

  return memo(LazyLoadedSwipeModal)
}
