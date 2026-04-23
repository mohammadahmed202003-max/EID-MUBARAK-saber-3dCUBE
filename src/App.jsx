import { useEffect } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

export default function App() {
  useEffect(() => {
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000010)

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
    camera.position.z = 4

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(renderer.domElement)

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.5,
      0.4,
      0.85
    )
    composer.addPass(bloomPass)

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({
        color: 0x00ffee,
        emissive: 0x002222,
        metalness: 0.6,
        roughness: 0.2
      })
    )
    scene.add(cube)

    const light = new THREE.PointLight(0xffffff, 3)
    light.position.set(5,5,5)
    scene.add(light)

    const saber = new THREE.Mesh(
      new THREE.PlaneGeometry(0.15, 5),
      new THREE.MeshBasicMaterial({ color: 0x00ffff })
    )
    saber.visible = false
    scene.add(saber)

    let cutting = false

    window.addEventListener('click', () => {
      cutting = true
      saber.visible = true
      saber.position.x = -3
    })

    function showMessage() {
      const msg = document.createElement('div')
      msg.innerText = "🌙 Eid Mubarak ✨"
      msg.style.position = "absolute"
      msg.style.top = "50%"
      msg.style.left = "50%"
      msg.style.transform = "translate(-50%, -50%)"
      msg.style.fontSize = "3rem"
      msg.style.color = "#00ffff"
      msg.style.fontFamily = "monospace"
      msg.style.textShadow = "0 0 20px #00ffff, 0 0 40px #00ffff"
      document.body.appendChild(msg)
    }

    function animate() {
      requestAnimationFrame(animate)

      cube.rotation.x += 0.01
      cube.rotation.y += 0.01

      if (cutting) {
        saber.position.x += 0.15
        if (saber.position.x > 3) {
          cutting = false
          saber.visible = false
          cube.visible = false
          showMessage()
        }
      }

      composer.render()
    }

    animate()

    return () => {
      renderer.dispose()
    }
  }, [])

  return null
}
