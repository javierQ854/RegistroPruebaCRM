import Button from "../Components/Button";
import Input from "../Components/Input";
import {useState} from "react";
import { set, useForm } from "react-hook-form";
import { registroDeUsuario } from "../Services/RegisterUserService";
import LoadingModal from "../Components/LoadingModal/LoadingModal";
const Home = ()=> {
    const {register,handleSubmit,reset,formState:{errors}} = useForm()
    const [msgRegistro,setMsgRegistro] = useState('')
    const [loading,setLoading] = useState(false)
    const [estadoRegistro, setEstadoRegistro] = useState("loading");
    const enviar = async (data)=>{
        try
        {
            setEstadoRegistro("loading");
            setMsgRegistro("Enviando...")
            setLoading(true)
            const res = await registroDeUsuario({usuario:data})
            setEstadoRegistro('success')
            setMsgRegistro("Registro exitoso, Pronto recibiras un correo electronico donde encontraras un link para poder acceder. (Puedes cerrar la ventana)");
            reset()
            setTimeout(()=>{setLoading(false)},7000)
        }catch(error){
            setEstadoRegistro("error");
            setMsgRegistro(error.message)
            setTimeout(()=>{setLoading(false)},2000)
        }
    }
    return(
        <section>
            <article className='flex flex-col justify-center gap-5 items-center p-5'>
                <h1 className="text-2xl md:text-3xl text-center font-bold text-[#008080]">Bienvenido a SofftTech</h1>
                <img className="w-20 md:w-40" src="./piusaludando.png" alt="" />
                <p className='text-center md:text-2xl'>Podras registrarte para acceder a nuestra <i className="font-bold text-[#008080]">prueba gratuita de CRM durante 15 días</i></p>
                <form onSubmit={handleSubmit(enviar)} className="lg:w-200  flex shadow-lg rounded w-full p-5 flex-col gap-5 justify-center items-center">
                    <Input 
                        placeHolder="Nombre"  
                        {...register('username',{required:'Por favor ingrese el nombre'})} 
                        />
                        {errors.username && (<p className="text-red-600 animate-pulse">{errors.username.message}</p>)}
                    <Input 
                        placeHolder="Apellidos" 
                        {...register('lastName',{required:'Por favor ingrese el apellido'})}
                        />
                        {errors.lastName && (<p className="text-red-600 animate-pulse">{errors.lastName.message}</p>)}
                    <Input 
                        Type="email"
                        placeHolder="Correo" 
                        {...register('email',{required:'Por favor ingrese su correo', pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Formato de correo no válido"
                          }})}
                    />
                        {errors.email && (<p className="text-red-600 animate-pulse">{errors.email.message}</p>)}
                    <Input
                        placeHolder="Teléfono (Opcional)"
                    Type="text"
                    onInput={(e) => e.target.value = e.target.value.replace(/\D/g, '')}
                    {...register("phone", {
                        pattern: {
                        value: /^[0-9]+$/,
                        message: "Solo se permiten números"
                        },
                        minLength: {
                        value: 10,
                        message: "Debe tener al menos 10 dígitos"
                        },
                        maxLength: {
                        value: 10,
                        message: "Debe tener máximo 10 dígitos"
                        }
                        })}
                    />
                    {errors.phone && <p className="text-red-500 text-sm animate-pulse">{errors.phone.message}</p>}
                    <Button texto='Enviar' />
                </form>
                <LoadingModal show={loading} message={msgRegistro} status={estadoRegistro} />
            </article>
        </section>
    )
}
export default Home;