"use client"

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/input'
import {api} from '@/lib/api'
import {useRouter} from 'next/navigation'

const schema = z.object({
    name: z.string().min(1, "O campo nome é obrigatório"),
    email: z.string().email("Digite um email válido.").min(1, "O email é obrigatório"),
    phone: z.string().refine((value) => {
        return /^\d{11}$/.test(value)
    }, {
        message: "O número de telefone deve estar (DDD) 999999999"
    }),
    address: z.string(),
})

type FormData = z.infer<typeof schema>

export function NewCustomerForm({userId}: {userId: string}) {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema)
    })

    const router = useRouter()

    async function handleRegisterCustomer(data: FormData) {
        await api.post("/api/customer", {
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address,
            userId: userId
        })

        router.refresh()
        router.replace("/dashboard/customer")

    }

    return (
        <form className='flex flex-col gap-1 mt-4' onSubmit={handleSubmit(handleRegisterCustomer)}>
            <label>Nome</label>
            <Input
                type='text'
                name='name'
                placeholder='Digite seu nome'
                error={errors.name?.message}
                register={register}
            />

            <section className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                <div>
                    <label>Telefone</label>
                    <Input
                        type='number'
                        name='phone'
                        placeholder='Ex. 21 999999999'
                        error={errors.phone?.message}
                        register={register}
                    />
                </div>
                <div>
                    <label>Email</label>
                    <Input
                        type='email'
                        name='email'
                        placeholder='Digite seu Email'
                        error={errors.email?.message}
                        register={register}
                    />
                </div>
            </section>
            <label>Endereço</label>
            <Input
                type='text'
                name='address'
                placeholder='Digite o endereço do cliente'
                error={errors.address?.message}
                register={register}
            />

            <button
                className='bg-blue-500 text-white self-start p-2 rounded mt-2 hover:bg-blue-600 duration-300 cursor-pointer'
                type='submit'
            >
                Cadastrar
            </button>
        </form>
    )
}