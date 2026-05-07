# Guia para implementar los assets en una web de simulacion de armado de PC

Esta carpeta contiene modelos 3D exportados desde Blender en formato `.glb` para usarse en una web interactiva.

## Objetivo

Crear una experiencia web donde el usuario pueda ver, seleccionar, mover o animar piezas de una PC:

- Gabinete/case
- Motherboard
- Fuente de poder/PSU
- Procesador/CPU
- 4 modulos RAM
- Tarjeta grafica/GPU
- Cables

El formato recomendado para la web es **GLB/glTF**. Funciona con:

- Three.js
- React Three Fiber
- Babylon.js
- Model Viewer

## Archivos principales

Para mostrar todo junto con la animacion ya hecha:

```text
pc_assembly_complete_animated.glb
```

Para mostrar todo junto sin animacion:

```text
pc_assembly_complete_static.glb
```

Para una simulacion dinamica donde cada pieza se controle por separado, usar los archivos `*_static.glb`:

```text
case_static.glb
motherboard_static.glb
psu_static.glb
cpu_static.glb
ram_1_static.glb
ram_2_static.glb
ram_3_static.glb
ram_4_static.glb
gpu_static.glb
cables_static.glb
```

Tambien existen versiones `*_animated.glb`, pero para una web interactiva es mejor controlar la animacion desde codigo.

## Manifest

El archivo:

```text
manifest.json
```

contiene:

- ID de cada pieza
- nombre del root original
- archivo estatico
- archivo animado
- bounds `min`, `max`, `size`, `center`
- datos de animacion global

Usar ese archivo para cargar assets automaticamente.

## Coordenadas

Los modelos usan coordenadas de Blender:

```text
Z = arriba
Y = profundidad
X = horizontal
```

Three.js tambien usa `Y` como arriba por defecto, asi que si se importa directamente puede verse rotado conceptualmente segun la camara que uses. Hay dos opciones:

1. Mantener las coordenadas tal como vienen y ajustar la camara/controles.
2. Envolver cada modelo en un `Group` y rotarlo si tu escena usa otro eje vertical.

Recomendacion inicial: cargar tal cual y colocar la camara mirando hacia el frente:

```js
camera.position.set(0, -8, 3);
controls.target.set(-3.5, -0.8, 2.0);
```

## Ejemplo minimo

Existe un archivo de prueba:

```text
threejs_preview.html
```

Sirve para comprobar que `pc_assembly_complete_animated.glb` carga en Three.js.

Debe abrirse desde un servidor local, no con doble clic directo, porque los navegadores bloquean algunos imports/modulos desde `file://`.

Ejemplo:

```bash
python -m http.server 8080
```

Luego abrir:

```text
http://localhost:8080/threejs_preview.html
```

## Recomendacion para la web interactiva

Para un simulador real de armado:

1. Cargar `case_static.glb`.
2. Cargar `motherboard_static.glb`.
3. Cargar los componentes restantes ocultos o fuera del case.
4. Cuando el usuario elija una pieza, animarla desde una posicion inicial hasta su posicion final.
5. Bloquear el siguiente paso hasta que el componente requerido este instalado.

Orden recomendado:

```text
1. PSU
2. Motherboard
3. CPU
4. RAM 1
5. RAM 2
6. RAM 3
7. RAM 4
8. GPU
9. Cables
```

## Posiciones finales

Las posiciones finales ya estan incorporadas dentro de los GLB estaticos. Si cargas todos los `*_static.glb` sin moverlos, deberian aparecer en posicion final instalada.

Si quieres iniciar piezas fuera del case, guarda su posicion final y anima desde un offset:

```js
const finalPosition = object.position.clone();
const startPosition = finalPosition.clone().add(new THREE.Vector3(2.5, -1.4, 0.4));
object.position.copy(startPosition);
```

Luego interpolar:

```js
object.position.lerpVectors(startPosition, finalPosition, progress);
```

## Mapa de assets

Tambien se incluye:

```text
asset-map.js
```

Ese archivo exporta una lista simple de assets para usar en JavaScript.

## Interacciones sugeridas

Cada componente puede tener estados:

```text
locked
available
selected
installing
installed
error
```

Reglas sugeridas:

- CPU solo se puede instalar despues de la motherboard.
- RAM solo se puede instalar despues de la motherboard.
- GPU solo se puede instalar despues de la motherboard.
- Cables solo se muestran despues de PSU + motherboard + GPU.
- La motherboard debe entrar antes que CPU/RAM/GPU.

## Animaciones sugeridas por codigo

Usar GSAP o una interpolacion propia.

Ejemplo conceptual:

```js
function installPart(object, startOffset, duration = 1.2) {
  const final = object.userData.finalPosition.clone();
  const start = final.clone().add(startOffset);
  object.position.copy(start);

  return animate01(duration, (t) => {
    const eased = 1 - Math.pow(1 - t, 3);
    object.position.lerpVectors(start, final, eased);
  });
}
```

Offsets recomendados:

```js
psu: new THREE.Vector3(-2.2, -1.4, 0.1)
motherboard: new THREE.Vector3(2.6, -1.35, 0.1)
cpu: new THREE.Vector3(1.3, -1.2, 1.1)
ram: new THREE.Vector3(0, -1.35, 0.6)
gpu: new THREE.Vector3(2.8, -1.4, 0.15)
cables: fade in / scale in
```

## Importante

Los modelos son estilizados y optimizados para una simulacion visual, no son CAD exacto ni piezas fabricables.

Para mejorar rendimiento en produccion:

- Usar los `*_static.glb` por componente.
- Activar lazy loading.
- Comprimir GLB con Draco o Meshopt si la web lo necesita.
- Evitar cargar la escena completa animada si el usuario controlara cada pieza por separado.
- Usar luces del motor web en vez de depender solo de luces exportadas.

## Entregables de esta carpeta

```text
manifest.json
asset-map.js
threejs_preview.html
pc_assembly_complete_animated.glb
pc_assembly_complete_static.glb
case_static.glb
motherboard_static.glb
psu_static.glb
cpu_static.glb
ram_1_static.glb
ram_2_static.glb
ram_3_static.glb
ram_4_static.glb
gpu_static.glb
cables_static.glb
```

