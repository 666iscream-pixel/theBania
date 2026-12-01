"use client";

import { useEffect, useState } from "react";

// Wideo z panelu: w demo plik leży w IndexedDB przeglądarki (localStorage nie mieści filmów).
// W pełnej wersji trafia na serwer, który kompresuje go do 720p.
const DB = "bania-media";
const STORE = "files";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export const putMedia = (id: string, blob: Blob) => run("readwrite", (s) => s.put(blob, id));
export const getMedia = (id: string) => run<Blob | undefined>("readonly", (s) => s.get(id));
export const delMedia = (id: string) => run("readwrite", (s) => s.delete(id));

export const isStored = (src: string) => src.startsWith("idb:");

// Adres do odtwarzania wideo zapisanego w przeglądarce.
export function useMediaUrl(src: string) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (!isStored(src)) return;
    let made = "";
    let live = true;
    getMedia(src.slice(4))
      .then((blob) => {
        if (blob && live) setUrl((made = URL.createObjectURL(blob)));
      })
      .catch(() => {});
    return () => {
      live = false;
      if (made) URL.revokeObjectURL(made);
    };
  }, [src]);
  return isStored(src) ? url : src;
}

// Okładka filmu: kadr z 1. sekundy, zmniejszony do 640 px.
export async function videoPoster(file: File) {
  const url = URL.createObjectURL(file);
  const v = document.createElement("video");
  v.muted = true;
  v.preload = "auto";
  v.src = url;
  await new Promise((r, j) => {
    v.onloadeddata = r;
    v.onerror = j;
  });
  v.currentTime = Math.min(1, (v.duration || 2) / 2);
  await new Promise((r) => (v.onseeked = r));
  const k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight));
  const c = document.createElement("canvas");
  c.width = Math.round(v.videoWidth * k);
  c.height = Math.round(v.videoHeight * k);
  c.getContext("2d")!.drawImage(v, 0, 0, c.width, c.height);
  URL.revokeObjectURL(url);
  return c.toDataURL("image/webp", 0.75);
}
