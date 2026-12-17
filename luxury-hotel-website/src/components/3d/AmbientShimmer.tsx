import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import {
  CanvasTexture,
  Color,
  type BufferAttribute,
  type BufferGeometry,
  type Points,
  type PointsMaterial,
} from 'three'

export interface AmbientShimmerProps {
  className?: string
  particleCount?: number
}

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(): void {
    // Gracefully suppress WebGL initialization errors and fall back to null.
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' })

    if (!gl) {
      return false
    }

    const loseContextExt = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    loseContextExt?.loseContext()
    return true
  } catch {
    return false
  }
}

/**
 * Deterministic pseudo-random generator so particle attributes remain pure across renders.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function createGlowTexture(): CanvasTexture | null {
  if (typeof document === 'undefined') {
    return null
  }

  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return null
  }

  const center = size / 2
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.3, 'rgba(255, 247, 240, 0.72)')
  gradient.addColorStop(0.7, 'rgba(227, 183, 160, 0.18)')
  gradient.addColorStop(1, 'rgba(227, 183, 160, 0)')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const texture = new CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

interface ShimmerFieldProps {
  count: number
}

function ShimmerField({ count }: ShimmerFieldProps) {
  const pointsRef = useRef<Points<BufferGeometry, PointsMaterial> | null>(null)

  const { basePositions, colors, phases, speeds } = useMemo(() => {
    const rand = createSeededRandom(202604)
    const positionsArray = new Float32Array(count * 3)
    const colorsArray = new Float32Array(count * 3)
    const phasesArray = new Float32Array(count)
    const speedsArray = new Float32Array(count)

    const ivory = new Color('#FFEDDD')
    const bronze = new Color('#BF9270')
    const peach = new Color('#E3B7A0')

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      positionsArray[i3] = (rand() - 0.5) * 11
      positionsArray[i3 + 1] = (rand() - 0.5) * 6.5
      positionsArray[i3 + 2] = (rand() - 0.5) * 3.5

      const paletteRoll = rand()
      const tint = paletteRoll < 0.52 ? ivory : paletteRoll < 0.82 ? peach : bronze
      colorsArray[i3] = tint.r
      colorsArray[i3 + 1] = tint.g
      colorsArray[i3 + 2] = tint.b

      phasesArray[i] = rand() * Math.PI * 2
      speedsArray[i] = 0.18 + rand() * 0.28
    }

    return {
      basePositions: positionsArray,
      colors: colorsArray,
      phases: phasesArray,
      speeds: speedsArray,
    }
  }, [count])

  const initialPositions = useMemo(() => new Float32Array(basePositions), [basePositions])
  const glowTexture = useMemo(() => createGlowTexture(), [])

  useEffect(() => {
    return () => {
      glowTexture?.dispose()
    }
  }, [glowTexture])

  useFrame(({ clock }) => {
    const points = pointsRef.current
    if (!points) return

    const posAttr = points.geometry.getAttribute('position') as BufferAttribute | undefined
    if (!posAttr) return

    const t = clock.getElapsedTime()
    const array = posAttr.array as Float32Array

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      const phase = phases[i]
      const speed = speeds[i]
      array[i3] = basePositions[i3] + Math.sin(t * speed + phase) * 0.18
      array[i3 + 1] = basePositions[i3 + 1] + Math.cos(t * (speed * 0.85) + phase) * 0.22
      array[i3 + 2] = basePositions[i3 + 2] + Math.sin(t * (speed * 0.6) + phase * 1.3) * 0.12
    }

    posAttr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[initialPositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.26}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        vertexColors
        map={glowTexture ?? undefined}
        alphaTest={0.01}
      />
    </points>
  )
}

/**
 * Lightweight, WebGL-guarded 3D ambient light particles in warm ivory, peach, and bronze.
 * Automatically disabled when `prefers-reduced-motion: reduce` is active or WebGL is unavailable.
 */
export function AmbientShimmer({ className, particleCount = 34 }: AmbientShimmerProps) {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isInView, setIsInView] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true,
  )

  const webglReady = useMemo(() => {
    if (prefersReducedMotion) {
      return false
    }
    return detectWebGLSupport()
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || !webglReady) {
      return
    }

    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState !== 'hidden')
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    const container = containerRef.current
    let observer: IntersectionObserver | null = null
    if (container && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsInView(entry?.isIntersecting ?? true)
        },
        { threshold: 0.01 },
      )
      observer.observe(container)
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      observer?.disconnect()
    }
  }, [prefersReducedMotion, webglReady])

  if (prefersReducedMotion || !webglReady) {
    return null
  }

  const isActive = isInView && isTabVisible

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={
        className
          ? `pointer-events-none absolute inset-0 overflow-hidden ${className}`
          : 'pointer-events-none absolute inset-0 overflow-hidden'
      }
    >
      <WebGLErrorBoundary>
        <Canvas
          frameloop={isActive ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.5], fov: 45, near: 0.1, far: 20 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: 'low-power',
            stencil: false,
            depth: false,
          }}
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <ShimmerField count={particleCount} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}

export default AmbientShimmer
