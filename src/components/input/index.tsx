'use client'

import { UseFormRegister, RegisterOptions } from "react-hook-form";

interface InputProps {
    type: string;
    placeholder: string;
    name: string;
    register: UseFormRegister<any>;
    error?: string;
    rules?: RegisterOptions;
}

export function Input({ name, placeholder, type, register, rules, error }: InputProps) {
    return (
        <>
            <input
                placeholder={placeholder}
                type={type}
                id={name}
                className="w-full border-1 rounded p-1"
                {...register(name, rules)}
            />
            {error && <p className="text-red-500 my-1">{error}</p> }
        </>
    )
}