// "use client"

// import { useEffect, useRef } from "react"
// import { Canvas } from "@react-three/fiber"
// import { OrbitControls, PerspectiveCamera, useTexture } from "@react-three/drei"
// import * as THREE from "three"
// import Image from "next/image"

// function AnimatedProfileImage() {
//   const groupRef = useRef<THREE.Group>(null)

//   // 1. Load the image as a texture
//   const texture = useTexture(
//     "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-pic-2FlahLQ8IjA18yXTX8GdKMR79H71xD.jpeg"
//   )

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (groupRef.current) {
//         groupRef.current.position.y = Math.sin(Date.now() * 0.0008) * 0.5
//       }
//     }, 16)

//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <group ref={groupRef} position={[0, 0, 0]}>
//       {/* Profile picture inside a plane, styled to match the old frame */}
//       <mesh position={[0, 0, 0]}>
//         <planeGeometry args={[2, 2.5]} />
//         {/* 2. Apply the loaded texture to the 'map' property */}
//         <meshBasicMaterial map={texture} />
//         {/* 3. The <Image> component is no longer needed here */}
//       </mesh>

//       {/* Frame border glow - kept for effect */}
//       <mesh position={[0, 0, 0.01]}>
//         <planeGeometry args={[2.1, 2.6]} />
//         <meshStandardMaterial
//           color="#ff006e"
//           metalness={0.9}
//           roughness={0.1}
//           emissive="#ff006e"
//           emissiveIntensity={0.3}
//         />
//       </mesh>
//     </group>
//   )
// }

// function FloatingParticles() {
//   const pointsRef = useRef<THREE.Points>(null)

//   useEffect(() => {
//     const geometry = new THREE.BufferGeometry()
//     const particleCount = 100
//     const positions = new Float32Array(particleCount * 3)

//     for (let i = 0; i < particleCount * 3; i += 3) {
//       positions[i] = (Math.random() - 0.5) * 10
//       positions[i + 1] = (Math.random() - 0.5) * 10
//       positions[i + 2] = (Math.random() - 0.5) * 10
//     }

//     geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

//     const interval = setInterval(() => {
//       if (pointsRef.current) {
//         pointsRef.current.rotation.x += 0.0002
//         pointsRef.current.rotation.y += 0.0003
//       }
//     }, 16)

//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <points ref={pointsRef}>
//       <bufferGeometry>
//         <bufferAttribute
//           attach="attributes-position"
//           count={100}
//           array={new Float32Array(300)}
//           itemSize={3}
//         />
//       </bufferGeometry>
//       <pointsMaterial size={0.05} color="#ff006e" />
//     </points>
//   )
// }

// export function HeroSection() {
//   return (
//     <section
//       id="about"
//       className="relative w-full min-h-screen pt-16 overflow-hidden"
//     >
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/3 to-accent/5" />

//       <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 gap-8">
//         {/* 3D Canvas with Animated Profile Image */}
//         <div className="hidden lg:flex lg:h-96">
//           <Canvas className="w-full">
//             <PerspectiveCamera makeDefault position={[0, 0, 5]} />
//             <ambientLight intensity={0.5} />
//             <pointLight position={[10, 10, 10]} intensity={1} />
//             <AnimatedProfileImage />
//             <FloatingParticles />
//             <OrbitControls enableZoom={false} autoRotate />
//           </Canvas>
//         </div>

//         {/* Content and Profile Photo */}
//         <div className="flex flex-col justify-center gap-6">
//           <div className="flex justify-center lg:hidden mb-4">
//             <div className="relative w-56 h-56 rounded-lg overflow-hidden neon-border">
//               <Image
//                 src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-pic-2FlahLQ8IjA18yXTX8GdKMR79H71xD.jpeg"
//                 alt="Govinda Prajapati Profile"
//                 width={224}
//                 height={224}
//                 className="w-full h-full object-cover"
//                 priority
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <h1 className="text-5xl lg:text-6xl font-bold gradient-text">
//               Govinda Prajapati
//             </h1>
//             <p className="text-xl text-primary font-semibold">
//               Full Stack Developer
//             </p>
//           </div>

//           <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
//             I build scalable, secure applications using modern technologies.
//             Specialized in React, Node.js, Java, and Machine Learning with a
//             passion for creating impactful digital solutions.
//           </p>

//           <div className="flex gap-4 flex-wrap">
//             <a
//               href="#contact"
//               className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all"
//             >
//               Get in Touch
//             </a>
//             <a
//               href="#projects"
//               className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-medium hover:bg-accent/10 transition-colors"
//             >
//               View Work
//             </a>
//           </div>

//           <div className="flex gap-6 pt-4">
//             <a
//               href="https://github.com/Govi2435"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-muted-foreground hover:text-primary transition-colors font-medium"
//             >
//               GitHub
//             </a>
//             <a
//               href="https://www.linkedin.com/in/govinda-prajapati-56b20725b/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-muted-foreground hover:text-secondary transition-colors font-medium"
//             >
//               LinkedIn
//             </a>
//             <a
//               href="mailto:govindapp2403@gmail.com"
//               className="text-muted-foreground hover:text-accent transition-colors font-medium"
//             >
//               Email
//             </a>
//           </div>
//         </div>

//         {/* This is the profile photo below the text, which you also have */}
//         <div className="hidden lg:flex justify-center">
//           <div className="relative w-64 h-80 rounded-xl overflow-hidden neon-border gradient-glow animate-float">
//             <Image
//               src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-pic-2FlahLQ8IjA18yXTX8GdKMR79H71xD.jpeg"
//               alt="Govinda Prajapati Profile"
//               width={256}
//               height={320}
//               className="w-full h-full object-cover"
//               priority
//             />
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
//         <div className="text-muted-foreground text-center">
//           <p className="text-sm mb-2">Scroll to explore</p>
//           <svg
//             className="w-6 h-6 mx-auto text-accent"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M19 14l-7 7m0 0l-7-7m7 7V3"
//             />
//           </svg>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useEffect, useRef } from "react"
// Removed: import { Canvas } from "@react-three/fiber"
// Removed: import { OrbitControls, PerspectiveCamera, useTexture } from "@react-three/drei"
// Removed: import * as THREE from "three"
import Image from "next/image"

// Removed: function AnimatedProfileImage() { ... }

// Removed: function FloatingParticles() { ... }

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/3 to-accent/5" />

      <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 gap-8">
        {/* 3D Canvas with Animated Profile Image - REMOVED */}
        
        {/* This is the profile photo that was at the bottom, MOVED UP to the first grid column */}
        <div className="hidden lg:flex justify-center">
          <div className="relative w-64 h-80 rounded-xl overflow-hidden neon-border gradient-glow animate-float">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-pic-2FlahLQ8IjA18yXTX8GdKMR79H71xD.jpeg"
              alt="Govinda Prajapati Profile"
              width={256}
              height={320}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Content and Profile Photo */}
        <div className="flex flex-col justify-center gap-6">
          <div className="flex justify-center lg:hidden mb-4">
            <div className="relative w-56 h-56 rounded-lg overflow-hidden neon-border">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-pic-2FlahLQ8IjA18yXTX8GdKMR79H71xD.jpeg"
                alt="Govinda Prajapati Profile"
                width={224}
                height={224}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl lg:text-6xl font-bold gradient-text">
              Govinda Prajapati
            </h1>
            <p className="text-xl text-primary font-semibold">
              Full Stack Developer
            </p>
          </div>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            I build scalable, secure applications using modern technologies.
            Specialized in React, Node.js, Java, and Machine Learning with a
            passion for creating impactful digital solutions.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-medium hover:bg-accent/10 transition-colors"
            >
              View Work
            </a>
          </div>

          <div className="flex gap-6 pt-4">
            <a
              href="https://github.com/Govi2435"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/govinda-prajapati-56b20725b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-secondary transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a
              href="mailto:govindapp2403@gmail.com"
              className="text-muted-foreground hover:text-accent transition-colors font-medium"
            >
              Email
            </a>
          </div>
        </div>

        {/* This is the profile photo below the text, which you also have - REMOVED from here */}
        
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="text-muted-foreground text-center">
          <p className="text-sm mb-2">Scroll to explore</p>
          <svg
            className="w-6 h-6 mx-auto text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}

