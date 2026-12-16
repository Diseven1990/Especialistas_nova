import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.120.0';
const URL='https://ztkkyygcmwhnhiviatvc.supabase.co'; const KEY='sb_publishable_AFy-s97Qoc5BZ1ut1Y16rQ_ESgyF17y'; // URL do projeto e chave publishable (ou anon), nunca service_role
export const configured=!!(URL&&KEY);export const db=configured?createClient(URL,KEY,{auth:{storageKey:'campus-hub-admin',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;

// Cliente público sem sessão de gestão: não permite mostrar rascunhos no iframe.
export const publicDb=configured?createClient(URL,KEY,{auth:{storageKey:'campus-hub-public',persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}):null;
