"use strict";
const {Plugin,Notice}=require("obsidian");
module.exports=class CanvasWheelZoom extends Plugin{
 onload(){
  this.applied=false;
  this.app.workspace.onLayoutReady(()=>this.apply());
  this.registerEvent(this.app.workspace.on("layout-change",()=>{if(!this.applied)this.apply();}));
  this.addCommand({id:"enable-native-wheel-zoom",name:"Set Canvas wheel to zoom",callback:()=>this.apply(true)});
 }
 findCore(){
  const p=this.app.internalPlugins?.getPluginById?.("canvas")?.instance||this.app.internalPlugins?.plugins?.canvas?.instance;
  if(p?.options&&typeof p.saveData==="function")return p;
  const leaf=this.app.workspace.getLeavesOfType("canvas").find(l=>l.view?.plugin?.options);
  return leaf?.view?.plugin||null;
 }
 async apply(notify=false){
  const core=this.findCore();if(!core)return;
  try{if(core.options.defaultWheelBehavior!=="zoom"){core.options.defaultWheelBehavior="zoom";await core.saveData(core.options);}this.applied=true;if(notify)new Notice("Canvas wheel: zoom (native setting).");}catch(e){this.applied=false;console.error("Canvas Wheel Zoom:",e);}
 }
};