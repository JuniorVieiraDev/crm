"use client"
import { CustomerProps } from '@/utils/customer.type'
import { api } from '@/lib/api'
import {useRouter} from 'next/navigation'

export function CardCustomer({ customer }: { customer: CustomerProps }) {
    const router = useRouter()

    async function handleDeleteCustomer() {
        try {
            const response = await api.delete('/api/customer', {
                params: {
                    id: customer.id
                }
            })

            router.refresh()

        } catch(err) {
            alert(err)
        }
    }

    return (
        <article className="flex flex-col bg-gray-100 border-gray-300 border-2 p-2 rounded-lg gap-2 hover:bg-gray-200 duration-200">
            <h2><strong>Nome:</strong> {customer.name}</h2>
            <p><strong>Email:</strong> {customer.email} </p>
            <p><strong>Telefone:</strong> {customer.phone} </p>
            <p><strong>Endereço:</strong> {customer.address} </p>
            <button
                className="bg-red-500 text-white px-3 rounded self-start hover:cursor-pointer"
                onClick={handleDeleteCustomer}
            >
                Deletar
            </button>
        </article>
    )
}