import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Rect width={24} height={24} fill="#041B67" fillOpacity={0.08} rx={4} />
    <Path
      fill="#041B67"
      d="M13.488 8.1H7.91a.95.95 0 0 0-.95.948v8.004a.95.95 0 0 0 .95.949h5.578a.95.95 0 0 0 .949-.949V9.048a.952.952 0 0 0-.949-.948Zm.283 8.95a.285.285 0 0 1-.285.285H7.907a.285.285 0 0 1-.285-.285V9.048c0-.157.128-.285.285-.285h5.579c.157 0 .285.128.285.285v8.002Z"
    />
    <Path
      fill="#041B67"
      d="M15.62 6h-5.578a.95.95 0 0 0-.948.949.33.33 0 0 0 .332.331.33.33 0 0 0 .331-.331c0-.158.128-.285.285-.285h5.579c.157 0 .285.127.285.285v8.004a.285.285 0 0 1-.285.285.33.33 0 0 0-.332.332.33.33 0 0 0 .332.331.95.95 0 0 0 .949-.948V6.949A.95.95 0 0 0 15.62 6Z"
    />
  </Svg>
)
export default SvgComponent
