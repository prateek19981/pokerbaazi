import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={25}
    height={32}
    fill="none"
    {...props}
  >
    <Path
      fill="#21317D"
      d="M6.089 7.733V0H0v18.29c0-4.503 2.452-8.454 6.089-10.557ZM12.948 6.123v6.117c3.008.375 5.34 2.937 5.34 6.042a6.096 6.096 0 1 1-12.193 0h-.007v10.564a12.194 12.194 0 0 0 6.101 1.641c6.734 0 12.19-5.458 12.19-12.197 0-6.474-5.051-11.777-11.43-12.167Z"
    />
    <Path
      fill="#ED1C24"
      d="M6.089 7.733A12.195 12.195 0 0 0 0 18.29V32h6.089V18.282h.006a6.092 6.092 0 0 1 5.335-6.042V6.123c-1.938.116-3.758.69-5.341 1.61Z"
    />
  </Svg>
)
export default SvgComponent
