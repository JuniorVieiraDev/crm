import { Container } from "@/components/container";
import Link from "next/link";

import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

import prismaClient from '@/lib/prisma'

export default async function NewTicket() {

    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        redirect("/")
    }

    const customers = await prismaClient.customer.findMany({
        where: {
            userId: session.user.id
        }
    })

    async function handleRegisterTicket(formData: FormData) {
        'use server'

        const name = formData.get("name")
        const description = formData.get("description")
        const customerId = formData.get("customer")

        if (!name || !description || !customerId) {
            return
        }

        await prismaClient.ticket.create({
            data: {
                name: name as string,
                description: description as string,
                customerId: customerId as string,
                status: "ABERTO",
                userId: session?.user.id
            }
        })

        redirect("/dashboard")
    }

    return (
        <Container>
            <main className="mt-3 mb-2">
                <div className="flex items-center gap-3">
                    <Link href='/dashboard' className="text-white p-2 rounded bg-gray-900 hover:text-gray-300">
                        Voltar
                    </Link>
                    <h1 className="text-3xl font-bold">Novo Chamado</h1>
                </div>

                <form className="flex flex-col mt-3" action={handleRegisterTicket}>
                    <label className="mb-1 font-medium text-lg">Nome do Chamado</label>
                    <input
                        className="w-full border-2 rounded-md p-1 mb-2"
                        type="text"
                        required
                        placeholder="Digite o nome do chamado"
                        name="name"
                    />

                    <label className="mb-1 font-medium text-lg">Descreva o Problema</label>
                    <textarea
                        className="w-full border-2 rounded-md p-1 mb-2 resize-none"
                        required
                        placeholder="Descreva o problema..."
                        name="description"
                    ></textarea>

                    {customers.length !== 0 && (
                        <>
                            <label className="mb-1 font-medium text-lg">Selecione o Cliente</label>
                            <select
                                className="w-full border-2 rounded-md p-1 mb-2"
                                name="customer"
                            >
                                {customers.map(customer => (
                                    <option
                                        value={customer.id}
                                        key={customer.id}
                                    >
                                        {customer.name}
                                    </option>
                                ))}
                            </select>
                        </>
                    )}

                    {customers.length === 0 && (
                        <Link href='/dashboard/customer/new'>
                            Você ainda não tem nenhum cliente, <span className="font-bold">Cadastrar Cliente</span>
                        </Link>
                    )}

                    <button
                        type="submit"
                        className="bg-blue-500 text-white rounded self-start p-2 mt-2 hover:cursor-pointer hover:bg-blue-600 duration-400 disabled:bg-gray-500 disabled:cursor-not-allowed"
                        disabled={customers.length === 0}
                    >
                        Cadastrar
                    </button>


                </form>
            </main>
        </Container>
    )
}