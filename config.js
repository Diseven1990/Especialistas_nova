import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.120.0';
const URL='https://ztkkyygcmwhnhiviatvc.supabase.co'; const KEY='sb_publishable_AFy-s97Qoc5BZ1ut1Y16rQ_ESgyF17y'; // URL do projeto e chave publishable (ou anon), nunca service_role
export const configured=!!(URL&&KEY);export const db=configured?createClient(URL,KEY,{auth:{storageKey:'mav-hub-admin',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export const seed={slug:'joseanne-araujo',name:'Joseanne Araújo',specialty:'Comunicação e Marketing',bio:'Formada em Jornalismo, com especialização em Comunicação e Marketing, atua na criação de estratégias e conteúdos para fortalecer a presença digital das marcas.',photo:'joseanne.jpg',videos:[{youtube_id:'N0wkRYQy99E',title:'Marcas em Contexto Digital',position:0},{youtube_id:'ueDOmi4KByg',title:'Masterclass 02 — título por confirmar',position:1}]};

// Cliente público sem sessão de gestão: não permite mostrar rascunhos no iframe.
export const publicDb=configured?createClient(URL,KEY,{auth:{storageKey:'mav-hub-public',persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}):null;
