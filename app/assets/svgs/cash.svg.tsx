import * as React from "react"
import Svg, {
  SvgProps,
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
  ClipPath,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#499172"
        d="M7.802 3.386h-.949L3.768 1.144 5.19.11a.187.187 0 0 1 .262.042l2.35 3.234Zm-1.253 8.473L4.2 8.625h.949l3.085 2.242L6.811 11.9a.188.188 0 0 1-.262-.041Z"
      />
      <Path
        fill="#5EB08E"
        d="M7.492 3.374H6.417L2.373 2.06 3.517.486l3.975 2.888Zm3.384 4.847V5.833l.984.715a.187.187 0 0 1 .041.262L10.876 8.22Zm-9.75-2.055L.142 5.45A.187.187 0 0 1 .1 5.189l1.026-1.412v2.389Zm7.207 5.236L4.51 8.624h1.075l4.043 1.314-1.033 1.422a.187.187 0 0 1-.262.042Z"
      />
      <Path
        fill="url(#b)"
        d="m11.738 4.686-.112-.035-.75-.24v3.58l.75-2.342.233-.727a.188.188 0 0 0-.121-.236ZM.376 6.35l-.232.726a.187.187 0 0 0 .121.236l.111.035.75.24V4.009L.376 6.35Zm4.947-3.726-3.21-1.043a.188.188 0 0 0-.235.12l-.3.923-.244.75h6.297l-2.308-.75Zm-.95 6 2.307.75 3.209 1.043a.188.188 0 0 0 .236-.12l.3-.923.244-.75H4.372Z"
      />
      <Path
        fill="url(#c)"
        d="M11.063 3H.937a.188.188 0 0 0-.187.188v5.624c0 .104.084.188.188.188h10.124a.187.187 0 0 0 .188-.188V3.189A.187.187 0 0 0 11.062 3Z"
      />
      <Path
        fill="#76D994"
        d="M10.896 3 6.24 7.656l-.265-.265L10.365 3h.531ZM9.836 3 5.71 7.126l-.53-.53L8.775 3h1.061Z"
      />
      <Path
        fill="#A7EAB8"
        d="M9.563 8.25H2.53c-.028-.057.186-.938-.844-.938H1.5V4.688c.125-.03.938.176.938-.75V3.75h7.124v.188c0 .925.814.719.938.75v2.625c-.125.03-.938-.176-.938.75v.187Zm-6.669-.375h6.303c.058-.547.381-.87.928-.928V5.053c-.547-.058-.87-.381-.928-.928H2.803c-.058.547-.381.87-.928.928v1.894c.576.06.949.4 1.02.928Z"
      />
      <Path
        fill="#fff"
        d="M6 5.813h-.375a.187.187 0 1 1 0-.375h.75v-.375H6v-.375h-.375v.375a.563.563 0 1 0 0 1.125H6a.187.187 0 1 1 0 .375h-.75v.375h.375v.375H6v-.375a.563.563 0 1 0 0-1.125ZM6.938 5.813h.375v.375h-.375v-.375ZM4.313 5.813h.375v.375h-.375v-.375Z"
      />
    </G>
    <Defs>
      <LinearGradient
        id="b"
        x1={6.001}
        x2={6.001}
        y1={1.572}
        y2={10.426}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#549D7F" />
        <Stop offset={0.254} stopColor="#56A180" />
        <Stop offset={0.516} stopColor="#5DAE85" />
        <Stop offset={0.781} stopColor="#69C28C" />
        <Stop offset={1} stopColor="#76D994" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={6}
        x2={6}
        y1={3}
        y2={9}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#549D7F" />
        <Stop offset={0.218} stopColor="#61B487" />
        <Stop offset={0.484} stopColor="#6DC88E" />
        <Stop offset={0.746} stopColor="#74D593" />
        <Stop offset={1} stopColor="#76D994" />
      </LinearGradient>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h12v12H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
