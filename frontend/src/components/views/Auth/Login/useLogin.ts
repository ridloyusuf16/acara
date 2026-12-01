import { useState } from "react";
import * as yup from 'yup';
import {useForm} from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import { ILogin } from "@/types/Auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";


const useLogin = () => {
    const router = useRouter();
    const [isVisible, setIsVisible] = useState(false);
    const toggleVisibility = () => setIsVisible(!isVisible);
    const callbackUrl: string = (router.query.callbackUrl as string) || "/";

    const loginSchema = yup.object().shape({
        identifier: yup.string().required("Please input your email or username."),
        password: yup.string().required("Please input your password"),
    })

    const {control, handleSubmit, formState: {errors}, reset, setError} = useForm({
        resolver: yupResolver(loginSchema)
    })

    const loginServices = async (payload: ILogin) => {

        const result = await signIn("credentials", {...payload, redirect: false, callbackUrl});
        console.log(result);
        if(result?.error && result?.status === 401){
            throw new Error("Login failed.")
        }
    } 

    const {mutate: mutateLogin, isPending: isPendingLogin} = useMutation({
        mutationFn: loginServices,
        onError(error){
            console.log("Gagal");
            setError("root", {
                message: error.message
            })
        },
        onSuccess: () => {
            console.log(callbackUrl);
            router.push(callbackUrl)
            reset()
        }
    })

    const handleLogin = (data: ILogin) => {
        mutateLogin(data)
    }

    return {
        isVisible,
        toggleVisibility,
        control,
        handleSubmit,
        handleLogin,
        isPendingLogin,
        errors
    }
}

export default useLogin