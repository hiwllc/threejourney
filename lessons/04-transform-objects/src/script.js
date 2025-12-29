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
// const geometry = new THREE.BoxGeometry(1, 1, 1) // width, height, depth
// const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }) // we can use named colors, hex, etc.
// const mesh = new THREE.Mesh(geometry, material) // we combine the geometry and material

// to transform an object we have, position, scale, rotation and quaternion
// position have x, y, and z properties
// mesh.position.x = -0.7
// mesh.position.y = 0.5
// mesh.position.z = 0.2

// we can also use the .set(x, y, z) method to set all the properties at once
// mesh.position.set(0.7, -0.6, 1)

// Position inherit from Vector3

/** we start to create a group now */
const group = new THREE.Group()
scene.add(group)

const colors = [0xff0000, 0x00ff00, 0x0000ff]

for (const color in colors) {
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: colors[color] })
  )

  cube.position.x = color * 2 - 2

  group.add(cube)
}

// we can also transform the whole group
group.position.y = -1
group.scale.y = 2
group.rotation.y = 0.5

// Axes Helper adds axes to the scene to help visualize the 3D space
const axes = new THREE.AxesHelper()
scene.add(axes)

// We can also change the scale of an object
// mesh.scale.set(1, 1, 1)

// Rotation is in radians values
// mesh.rotation.x = 1 // this will rotate the cube on the X axis
// mesh.rotation.y = 0.5 // this will rotate the cube on the Y axis
// mesh.rotation.z = 0.2 // this will rotate the cube on the Z axis

// Full rotation can be Math.PI / 2
// mesh.rotation.x = Math.PI / 2

// We can also change the rotation order if needed with .rotation.reorder('YXZ')
// quaternion is a representative way to represent rotation.

// Add the object to the scene
// scene.add(mesh)

// Sizes
const sizes = {
  width: 800,
  height: 600
}

// We create a camera to the scene
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3 // we move the camera away from the cube so the object can stay in the center of the screen

// We are changing the camera position to see how it affects the view
// camera.position.y = 1
// camera.position.x = 1

// Add the camera to the scene
scene.add(camera)

// camera.lookAt(mesh.position) // we make the camera look at the center of the scene where the mesh is located

// Render
const renderer = new THREE.WebGLRenderer({
  canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)
