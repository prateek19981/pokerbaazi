import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={28}
    fill="none"
    {...props}
  >
    <Path
      fill="#AE285D"
      d="M16.01 0c1.633 2.804 3.28 5.6 4.894 8.416-2.61 4.604-5.182 9.23-7.88 13.784-1.036 1.748-2.043 3.512-3.067 5.266-3.319.02-6.638.019-9.957.014.101-.227.201-.456.324-.673C5.55 17.87 10.796 8.944 16.01 0ZM16.01 17.098c3.332-.001 6.662-.025 9.993.03 1.984 3.459 4.031 6.88 5.997 10.347-3.331.016-6.66.003-9.992 0-1.982-3.469-4.053-6.886-5.997-10.377Z"
    />
  </Svg>
)
export default SvgComponent
