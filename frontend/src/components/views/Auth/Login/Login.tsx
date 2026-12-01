import { Card, Input, InputGroup, Button, Spinner, TextField, FieldError } from "@heroui/react"
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Image from "next/image"
import Link from "next/link"
import useLogin from "./useLogin"
import { Controller } from "react-hook-form";
import { cn } from "@/utils/cn";

const Login = () => {
    const {isVisible , toggleVisibility, control, handleLogin, handleSubmit, isPendingLogin, errors} = useLogin()

    return (
        <>
            <div className="flex w-full flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
                <div className="flex w-full lg:w-1/3 flex-col items-center justify-center gap-10">
                    <Image 
                        src="/images/general/logo.svg"
                        alt="logo"
                        width={180}
                        height={100}
                        style={{ width: 'auto', height: 'auto' }}
                        priority
                    />
                    <Image 
                        src="/images/illustration/login.svg"
                        alt="login"
                        className="w-2/3 lg:w-full"
                        width={1024}
                        height={1024}
                        priority
                    />
                </div>
                <Card variant="default" className="shadow-md/20 border border-gray-100">
                    <Card.Content className="p-8">
                        <h2 className="text-2xl font-bold text-red-500">Login</h2>
                        <p className="text-small mb-4">Don{"'"}t have an account?&nbsp;
                            <Link href="/auth/register" className="font-semibold text-red-400">
                                Register
                            </Link>
                        </p>
                        {errors.root && (
                            <p className="mb-2 font-medium text-danger">{errors?.root?.message}</p>
                        )}
                        <form className={cn("flex w-80 flex-col", Object.keys(errors).length > 0 ? "gap-4" : "gap-2")} onSubmit={handleSubmit(handleLogin)}>
                            <Controller name="identifier" control={control} render={({field}) => (
                                <TextField {...field}  fullWidth isInvalid={errors.identifier != undefined} type="text" aria-label="identifier" className="mb-3">
                                    <Input placeholder="Email / Username"/>
                                    <FieldError>{errors.identifier?.message}</FieldError>
                                </TextField>
                            )}/>
                            <Controller name="password" control={control} render={({field}) => (
                                <TextField {...field}  fullWidth isInvalid={errors.password != undefined} type="text" aria-label="Password" className="mb-3">
                                    <InputGroup>
                                        <InputGroup.Input
                                        {...field}
                                        type={isVisible ? "text" : "password"}
                                        placeholder="Password"
                                        />
                                        <InputGroup.Suffix>
                                        <button
                                            className="focus:outline-none"
                                            type="button"
                                            onClick={toggleVisibility}
                                        >
                                            {isVisible ? (
                                            <FaEyeSlash className="text-xl text-default-400" />
                                            ) : (
                                            <FaEye className="text-xl text-default-400" />
                                            )}
                                        </button>
                                        </InputGroup.Suffix>
                                    </InputGroup>
                                    <FieldError>{errors.password?.message}</FieldError>
                                </TextField>
                            )}/>
                            
                            <Button type="submit" className="min-w-full" variant="danger">
                                {isPendingLogin ? (
                                    <Spinner color="current" size="sm" />
                                ) : "Masuk"}
                            </Button>
                        </form>
                    </Card.Content>
                </Card>
            </div>
        </>
    )
}

export default Login