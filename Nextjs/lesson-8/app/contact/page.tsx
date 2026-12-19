"use client";
import { useForm } from "react-hook-form"

type FormData = {
    name: string,
    email: string
}

const Register = () => {
    const {
        register,
        handleSubmit,
        formState: { errors},
    } = useForm<FormData>();

    function onSubmit(data: FormData){
        console.log(data);
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>

        <input
            {...register("name",{
                required:"Name is required",
            })}
            placeholder="Name" 
        />
        {errors.name && (
            <p>{errors.name.message}</p>
        )}

        <input
            {...register("email",{
                required:"Email is required",
            })}
            placeholder="Email"
        />
        {errors.email && (
            <p>{errors.email.message}</p>
        )}

        <button type="submit">
            Submit
        </button>
    </form>
  )
}

export default Register