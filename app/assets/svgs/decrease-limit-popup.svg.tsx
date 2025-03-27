import * as React from "react"
import Svg, { SvgProps, Defs, ClipPath, Rect, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={76} height={76} {...props}>
    <Defs>
      <ClipPath id="a">
        <Rect
          width={70}
          height={70}
          fill="#d3c9c9"
          stroke="#fff"
          strokeWidth={3}
          rx={35}
          transform="translate(168.348 887.294)"
        />
      </ClipPath>
    </Defs>
    <G fill="#d3c9c9" stroke="#fff" strokeWidth={3}>
      <Rect width={76} height={76} stroke="none" rx={38} />
      <Rect width={73} height={73} x={1.5} y={1.5} fill="none" rx={36.5} />
    </G>
    <G clipPath="url(#a)" transform="translate(-165.348 -884.294)">
      <Path
        fill="#f27618"
        d="M238.562 922.079a35.214 35.214 0 1 1-35.214-35.214 35.216 35.216 0 0 1 35.214 35.214Z"
      />
      <Path
        fill="#fff"
        d="M203.301 939.472a4.493 4.493 0 0 1-3.19-1.173 3.74 3.74 0 0 1-1.257-2.84 3.618 3.618 0 0 1 1.272-2.856 4.645 4.645 0 0 1 3.178-1.111 4.518 4.518 0 0 1 3.166 1.123 3.677 3.677 0 0 1 1.233 2.84 3.757 3.757 0 0 1-1.22 2.875 4.48 4.48 0 0 1-3.182 1.142ZM207.213 905.526l-.847 21.437a1.222 1.222 0 0 1-1.22 1.173h-3.836a1.221 1.221 0 0 1-1.218-1.179l-.8-21.435a1.222 1.222 0 0 1 1.22-1.268h5.48a1.22 1.22 0 0 1 1.221 1.272Z"
      />
    </G>
  </Svg>
)
export default SvgComponent
