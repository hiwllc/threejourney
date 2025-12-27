import * as THREE from 'three'

const canvas = document.querySelector('.webgl')

/**
 * We need for elements
 * 
 * 1. Scene
 * 2. Objects
 * 3. Camera
 * 4. Renderer
 */

// Create a new scene
const scene = new THREE.Scene()

// Objects: Primitives geometries, models, particles, lights, etc.
// To create an object we need a Mesh which is a combination of Geometry (the shape) and Material (the look)
const geometry = new THREE.BoxGeometry(1, 1, 1) // width, height, depth
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }) // we can use named colors, hex, etc.
const mesh = new THREE.Mesh(geometry, material) // we combine the geometry and material

scene.add(mesh);

// Sizes
const sizes = {
  width: 800,
  height: 600
}

// We create a camera to the scene
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3 // we move the camera away from the cube se the object can stay in the center of the screen

scene.add(camera)

// Render
const renderer = new THREE.WebGLRenderer({
  canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)