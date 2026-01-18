import maquinariasData from '../mooks/maquinarias.json';
import fertilizantesData from '../mooks/fertilizantes.json';
import sanitizantesData from '../mooks/sanitizantes.json';

const TRACTORES_KEY = 'tractores';
const IMPLEMENTOS_KEY = 'implementos';
const FERTILIZANTES_KEY = 'fertilizantes';
const SANITIZANTES_KEY = 'sanitizantes';

function isValidJson(str) {
  if (!str || str === 'undefined' || str === 'null') return false;
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

export function getTractores() {
  const tractores = localStorage.getItem(TRACTORES_KEY);
  if (isValidJson(tractores)) {
    return JSON.parse(tractores);
  }
  // Cargar datos por defecto desde el mock
  saveTractores(maquinariasData.tractores);
  return maquinariasData.tractores;
}

export function saveTractores(tractores) {
  localStorage.setItem(TRACTORES_KEY, JSON.stringify(tractores));
}

export function getImplementos() {
  const implementos = localStorage.getItem(IMPLEMENTOS_KEY);
  if (isValidJson(implementos)) {
    return JSON.parse(implementos);
  }
  // Cargar datos por defecto desde el mock
  saveImplementos(maquinariasData.implementos);
  return maquinariasData.implementos;
}

export function saveImplementos(implementos) {
  localStorage.setItem(IMPLEMENTOS_KEY, JSON.stringify(implementos));
}

export function getFertilizantes() {
  const fertilizantes = localStorage.getItem(FERTILIZANTES_KEY);
  if (isValidJson(fertilizantes)) {
    return JSON.parse(fertilizantes);
  }
  // Cargar datos por defecto desde el mock (es un array directo)
  saveFertilizantes(fertilizantesData);
  return fertilizantesData;
}

export function saveFertilizantes(fertilizantes) {
  localStorage.setItem(FERTILIZANTES_KEY, JSON.stringify(fertilizantes));
}

export function getSanitizantes() {
  const sanitizantes = localStorage.getItem(SANITIZANTES_KEY);
  if (isValidJson(sanitizantes)) {
    return JSON.parse(sanitizantes);
  }
  // Cargar datos por defecto desde el mock (es un array directo)
  saveSanitizantes(sanitizantesData);
  return sanitizantesData;
}

export function saveSanitizantes(sanitizantes) {
  localStorage.setItem(SANITIZANTES_KEY, JSON.stringify(sanitizantes));
}
