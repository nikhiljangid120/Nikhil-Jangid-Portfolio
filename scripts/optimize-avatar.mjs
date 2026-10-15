import fs from 'node:fs';
// Reduce the bundled sample's unused facial targets without changing textures or topology.
const path = 'public/models/portfolio-avatar.glb';
const file = fs.readFileSync(path);
if (file.readUInt32LE(0) !== 0x46546c67) throw new Error('Expected a GLB file.');
const jsonLength = file.readUInt32LE(12);
const document = JSON.parse(file.subarray(20, 20 + jsonLength).toString());
const binary = file.subarray(28 + jsonLength);
const retained = new Set(['mouthSmile', 'eyesClosed', 'eyeBlinkLeft', 'eyeBlinkRight']);
for (let meshIndex = 0; meshIndex < document.meshes.length; meshIndex++) {
  const mesh = document.meshes[meshIndex];
  const names = mesh.extras?.targetNames;
  if (!names) continue;
  const indices = names.map((name, index) => retained.has(name) ? index : -1).filter((index) => index >= 0);
  mesh.extras.targetNames = indices.map((index) => names[index]);
  for (const primitive of mesh.primitives) if (primitive.targets) primitive.targets = indices.map((index) => primitive.targets[index]);
  if (mesh.weights) mesh.weights = indices.map((index) => mesh.weights[index]);
  for (const node of document.nodes) if (node.mesh === meshIndex && node.weights) node.weights = indices.map((index) => node.weights[index]);
}
const used = new Set();
for (const mesh of document.meshes) for (const primitive of mesh.primitives) {
  for (const index of Object.values(primitive.attributes)) used.add(index);
  if (primitive.indices !== undefined) used.add(primitive.indices);
  for (const target of primitive.targets || []) for (const index of Object.values(target)) used.add(index);
}
for (const skin of document.skins || []) if (skin.inverseBindMatrices !== undefined) used.add(skin.inverseBindMatrices);
for (const animation of document.animations || []) for (const sampler of animation.samplers) { used.add(sampler.input); used.add(sampler.output); }
const map = new Map([...used].sort((a, b) => a - b).map((index, next) => [index, next]));
for (const mesh of document.meshes) for (const primitive of mesh.primitives) {
  for (const key of Object.keys(primitive.attributes)) primitive.attributes[key] = map.get(primitive.attributes[key]);
  if (primitive.indices !== undefined) primitive.indices = map.get(primitive.indices);
  for (const target of primitive.targets || []) for (const key of Object.keys(target)) target[key] = map.get(target[key]);
}
for (const skin of document.skins || []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = map.get(skin.inverseBindMatrices);
for (const animation of document.animations || []) for (const sampler of animation.samplers) { sampler.input = map.get(sampler.input); sampler.output = map.get(sampler.output); }
document.accessors = [...map.keys()].map((index) => document.accessors[index]);
const views = new Set();
for (const accessor of document.accessors) {
  if (accessor.bufferView !== undefined) views.add(accessor.bufferView);
  if (accessor.sparse) { views.add(accessor.sparse.indices.bufferView); views.add(accessor.sparse.values.bufferView); }
}
for (const image of document.images || []) if (image.bufferView !== undefined) views.add(image.bufferView);
const viewMap = new Map([...views].sort((a, b) => a - b).map((index, next) => [index, next]));
for (const accessor of document.accessors) {
  if (accessor.bufferView !== undefined) accessor.bufferView = viewMap.get(accessor.bufferView);
  if (accessor.sparse) { accessor.sparse.indices.bufferView = viewMap.get(accessor.sparse.indices.bufferView); accessor.sparse.values.bufferView = viewMap.get(accessor.sparse.values.bufferView); }
}
for (const image of document.images || []) if (image.bufferView !== undefined) image.bufferView = viewMap.get(image.bufferView);
let offset = 0;
const chunks = [];
document.bufferViews = [...viewMap.keys()].map((index) => {
  const view = document.bufferViews[index];
  if (view.buffer !== 0) throw new Error('Only a single embedded buffer is supported.');
  const data = binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
  const result = { ...view, byteOffset: offset };
  chunks.push(data); offset += data.length;
  const padding = (4 - offset % 4) % 4;
  chunks.push(Buffer.alloc(padding)); offset += padding;
  return result;
});
document.buffers = [{ byteLength: offset }];
let json = Buffer.from(JSON.stringify(document));
json = Buffer.concat([json, Buffer.alloc((4 - json.length % 4) % 4, 0x20)]);
const bin = Buffer.concat(chunks);
const header = Buffer.alloc(20); header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(28 + json.length + bin.length, 8); header.writeUInt32LE(json.length, 12); header.writeUInt32LE(0x4e4f534a, 16);
const binHeader = Buffer.alloc(8); binHeader.writeUInt32LE(bin.length); binHeader.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync(path, Buffer.concat([header, json, binHeader, bin]));
console.log(`Avatar: ${file.length.toLocaleString()} → ${fs.statSync(path).size.toLocaleString()} bytes; unused facial targets removed.`);
