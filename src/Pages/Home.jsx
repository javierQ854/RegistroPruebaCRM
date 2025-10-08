import Button from "../Components/Button";
import Input from "../Components/Input";
import { useForm } from "react-hook-form";
const Home = ()=> {
    const enviar= (data)=>{
        
    }
    const {register,handleSubmit,formState:{errors}} = useForm()
    return(
        <section>
            <article className='flex flex-col justify-center gap-5 items-center p-5'>
                <h1 className="text-3xl font-bold text-[#008080]">Bienvenido</h1>
                <p className='text-center'>Podras registrarte para acceder a nuestro <i className="font-bold text-[#008080]">CRM Gratuito durante 15 dias</i></p>
                <form onSubmit={handleSubmit(enviar)} className="flex flex-col gap-5 justify-center items-center">
                    <Input 
                        placeHolder="Nombre"  
                        {...register('nombre',{required:'Por favor ingrese el nombre'})} 
                        />
                        {errors.nombre && (<p className="text-red-600">{errors.nombre.message}</p>)}
                    <Input 
                        placeHolder="Apellidos" 
                        {...register('apellidos',{required:'Por favor ingrese el apellido'})}
                        />
                        {errors.apellidos && (<p className="text-red-600">{errors.apellidos.message}</p>)}
                    <Input 
                        placeHolder="Correo" 
                        {...register('correo',{required:'Por favor ingrese su correo'})}
                        />
                        {errors.correo && (<p className="text-red-600">{errors.correo.message}</p>)}
                    <Input 
                        placeHolder="Telefono (Opcional)"
                        {...register('telefono')}
                    />
                        
                    <Button texto='Enviar' />
                </form>
            </article>
        </section>
    )
}
export default Home;