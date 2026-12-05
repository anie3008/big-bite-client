import { headers } from "next/headers";
import { auth } from "../auth";
import { ensureMongoConnection } from "../mongodb";
import { redirect } from "next/navigation";
import "server-only";

export const getSession = async() =>{ 
    await ensureMongoConnection();
    const session = await auth.api.getSession({
        headers: await headers()
    })
    return session;
}

export const getToken = async () => {
    const session = await getSession();
    if(!session || !session.session.token){
        redirect("/unauthorized")
    }
    return session.session.token
}

export const authFetch = async(api:string) => {
const token = await getToken();
const res = await fetch(api,{
    headers: {
        authorization : `Bearer ${token}`
    }
})
return res;
}

export const protectedMutation = async(api: string, method: string, data?: unknown) => {
    const token = await getToken();
    const res = await fetch (api, {
        method: method,
        headers: {
            'content-type' : 'application/json',
            authorization: `Bearer ${token}`
        },
        body: data? JSON.stringify(data):null
    })
    return res;
}

export const requireRole = async (role:string) => {
    const session = await getSession()

      if (!session?.user) {
    redirect("/sign-in");
  }
    if(session?.user.role !==role){
        redirect('/unauthorized')
    }
    return session;
}