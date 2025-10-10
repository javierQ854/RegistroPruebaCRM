const URL = "https://apiregistrosbeta-ede4bqadanc8b3b2.brazilsouth-01.azurewebsites.net"

export const registroDeUsuario = async ({usuario})=>{
    try
    {
        const res = await fetch(`${URL}/Usuario`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body:JSON.stringify(usuario)
        })
        if(!res.ok)
        {
            console.log("Error en el servidor")
        }
        
        const result = await res.json()
        return result
    }catch(error){
        console.log('Error:',error)
        throw error
    }
        
    
}