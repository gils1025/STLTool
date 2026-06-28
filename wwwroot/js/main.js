import * as THREE from 'https://unpkg.com/three@0.165.0/build/three.module.js';
import {OrbitControls} from 'https://unpkg.com/three@0.165.0/examples/jsm/controls/OrbitControls.js';
const v=document.getElementById('viewer');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xf0f0f0);
const cam=new THREE.PerspectiveCamera(45,v.clientWidth/v.clientHeight,.1,1000);
cam.position.set(0,0,120);
const r=new THREE.WebGLRenderer({antialias:true});r.setSize(v.clientWidth,v.clientHeight);v.appendChild(r.domElement);
const c=new OrbitControls(cam,r.domElement);
scene.add(new THREE.GridHelper(100,20));scene.add(new THREE.AxesHelper(25));
scene.add(new THREE.AmbientLight(0xffffff,1));
const d=new THREE.DirectionalLight(0xffffff,2);d.position.set(10,10,20);scene.add(d);
const g=new THREE.TorusKnotGeometry(10,3,128,16);const m=new THREE.MeshStandardMaterial();const mesh=new THREE.Mesh(g,m);scene.add(mesh);
document.getElementById('reset').onclick=()=>{cam.position.set(0,0,120);c.target.set(0,0,0);c.update();}
addEventListener('resize',()=>{cam.aspect=v.clientWidth/v.clientHeight;cam.updateProjectionMatrix();r.setSize(v.clientWidth,v.clientHeight);});
(function anim(){requestAnimationFrame(anim);c.update();r.render(scene,cam);})();