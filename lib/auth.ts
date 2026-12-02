import {cookies} from 'next/headers';
import {SignJWT,jwtVerify} from 'jose';
function key(){const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw Error('SESSION_SECRET must contain 32 characters');return new TextEncoder().encode(s)}
export async function session(){try{const token=(await cookies()).get('onex_session')?.value;if(!token)return null;return (await jwtVerify(token,key(),{algorithms:['HS256']})).payload.sub??null}catch{return null}}
export async function login(id:string){const token=await new SignJWT({}).setProtectedHeader({alg:'HS256'}).setSubject(id).setIssuedAt().setExpirationTime('8h').sign(key());(await cookies()).set('onex_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:28800})}
