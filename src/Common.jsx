import React, { useLayoutEffect, useRef } from "react";
import { createElement, ArrowUpRight, ArrowDown, ArrowRight, ArrowLeft, Pause, Play, ArrowUp, X, Equal, Square, Plus, Minus, Search, Maximize2, ChevronLeft, ChevronRight, ChevronDown, Copy, Check, Grid2X2, List } from "lucide";
import iconDefaults from "lucide/dist/esm/defaultAttributes.js";

const icons = { ArrowUpRight, ArrowDown, ArrowRight, ArrowLeft, Pause, Play, ArrowUp, X, Equal, Square, Plus, Minus, Search, Maximize2, ChevronLeft, ChevronRight, ChevronDown, Copy, Check, Grid2X2, List };
export function Icon({ name, className = "" }) {
  const mount = useRef(null);
  useLayoutEffect(() => {
    const attrs = { ...iconDefaults, width: "100%", height: "100%", "stroke-width": 1.6 };
    if (["Pause","Play","Square"].includes(name)) Object.assign(attrs, { fill: "currentColor", stroke: "none" });
    mount.current.replaceChildren(createElement(["svg", attrs, icons[name]]));
  }, [name]);
  return <span className={`lv-icon lv-${name} ${className}`} aria-hidden="true" ref={mount} />;
}

const filePreview = location.protocol === "file:";
export const readPath = () => (filePreview ? location.hash.slice(1) : location.pathname).replace(/\/+$/, "") || "/";
export const urlFor = (to) => filePreview ? "#" + to : to;
export function Link({ to, go, children, onClick, ...props }) {
  return <a href={urlFor(to)} onClick={e => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(to);
  }} {...props}>{children}</a>;
}
export function Mark({go}){
  return <Link go={go} to="/" className="wordmark" aria-label={document.documentElement.lang.startsWith("zh") ? "Lattice Visual 首页" : "Lattice Visual home"}>Lattice Visual</Link>;
}
export function More({to,go,children,className=""}){
  return <Link go={go} to={to} className={"more-link "+className}>{children}<Icon name="ArrowUpRight"/></Link>;
}
export const number = n=> String(n).padStart(2,"0");
