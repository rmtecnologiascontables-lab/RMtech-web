"use client"

import React, { CSSProperties, forwardRef, useRef } from "react"
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion"
import { useMousePositionRef } from "@/src/hooks/use-mouse-position-ref"

// Helper type that makes all properties of CSSProperties accept number | string
type CSSPropertiesWithValues = {
  [K in keyof CSSProperties]: string | number
}

interface StyleValue<T extends keyof CSSPropertiesWithValues> {
  from: CSSPropertiesWithValues[T]
  to: CSSPropertiesWithValues[T]
}

interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  label: string
  styles: Partial<{
    [K in keyof CSSPropertiesWithValues]: StyleValue<K>
  }>
  containerRef: React.RefObject<HTMLDivElement>
  radius?: number
  falloff?: "linear" | "exponential" | "gaussian"
}

interface LetterProps {
  char: string
  mousePositionRef: React.MutableRefObject<{ x: number; y: number }>
  styles: Partial<{
    [K in keyof CSSPropertiesWithValues]: StyleValue<K>
  }>
  containerRef: React.RefObject<HTMLDivElement>
  radius: number
  falloff: "linear" | "exponential" | "gaussian"
  key?: string | number
}

const Letter = ({
  char,
  mousePositionRef,
  styles,
  containerRef,
  radius,
  falloff,
}: LetterProps) => {
  const letterRef = useRef<HTMLSpanElement>(null)
  const proximity = useMotionValue(0)

  // Create transformed values for each style property at the top level of the component
  const transformedStyles = Object.entries(styles).reduce((acc, [key, value]) => {
    if (value) {
      const styleValue = value as StyleValue<any>
      acc[key] = useTransform(proximity, [0, 1], [styleValue.from, styleValue.to])
    }
    return acc
  }, {} as Record<string, any>)

  const calculateDistance = (
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): number => {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
  }

  const calculateFalloff = (distance: number): number => {
    const normalizedDistance = Math.min(Math.max(1 - distance / radius, 0), 1)

    switch (falloff) {
      case "exponential":
        return Math.pow(normalizedDistance, 2)
      case "gaussian":
        return Math.exp(-Math.pow(distance / (radius / 2), 2) / 2)
      case "linear":
      default:
        return normalizedDistance
    }
  }

  useAnimationFrame(() => {
    if (!containerRef.current || !letterRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const rect = letterRef.current.getBoundingClientRect()

    const letterCenterX = rect.left + rect.width / 2 - containerRect.left
    const letterCenterY = rect.top + rect.height / 2 - containerRect.top

    const distance = calculateDistance(
      mousePositionRef.current.x,
      mousePositionRef.current.y,
      letterCenterX,
      letterCenterY
    )

    proximity.set(calculateFalloff(distance))
  })

  return (
    <motion.span
      ref={letterRef}
      className="inline-block"
      aria-hidden="true"
      style={transformedStyles}
    >
      {char}
    </motion.span>
  )
}

const TextCursorProximity = forwardRef<HTMLSpanElement, TextProps>(
  (
    {
      label,
      styles,
      containerRef,
      radius = 150,
      falloff = "gaussian",
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const mousePositionRef = useMousePositionRef(containerRef)
    const words = label.split(" ")

    return (
      <span
        ref={ref}
        className={`${className} inline`}
        onClick={onClick}
        {...props}
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIndex) => (
              <Letter
                key={charIndex}
                char={char}
                mousePositionRef={mousePositionRef}
                styles={styles}
                containerRef={containerRef}
                radius={radius}
                falloff={falloff as "linear" | "exponential" | "gaussian"}
              />
            ))}
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
        <span className="sr-only">{label}</span>
      </span>
    )
  }
)

TextCursorProximity.displayName = "TextCursorProximity"
export default TextCursorProximity
