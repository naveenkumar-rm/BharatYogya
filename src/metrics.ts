import { supabase } from './supabase'
export type Metric='views'|'visits'|'checks'
const key='by-device-metrics'
export function getDeviceMetrics():Record<Metric,number> {
  try{const v=JSON.parse(localStorage.getItem(key)||'{}');return {views:Number(v.views)||0,visits:Number(v.visits)||0,checks:Number(v.checks)||0}}catch{return {views:0,visits:0,checks:0}}
}
export function recordMetric(kind:Metric) {
  try{const v=getDeviceMetrics();v[kind]++;localStorage.setItem(key,JSON.stringify(v));window.dispatchEvent(new Event('by-metrics'))}catch{/* storage unavailable */}
  if(supabase) void supabase.rpc('increment_public_metric',{metric:kind}).then(()=>window.dispatchEvent(new Event('by-metrics')))
}
export function recordVisit() {try{if(!sessionStorage.getItem('by-visit')){sessionStorage.setItem('by-visit','1');recordMetric('visits')}}catch{/* storage unavailable */}}
export async function readGlobalMetrics():Promise<Record<Metric,number>|null>{
  if(!supabase)return null
  const {data,error}=await supabase.rpc('read_public_metrics')
  if(error||!data||typeof data!=='object')return null
  const v=data as Record<Metric,number>
  return ['views','visits','checks'].every(k=>Number.isFinite(Number(v[k as Metric])))? {views:Number(v.views),visits:Number(v.visits),checks:Number(v.checks)}:null
}
