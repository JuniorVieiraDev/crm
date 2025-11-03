import { Container } from "@/components/container";
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from "next/link";
import { CardCustomer } from "./components/card";
import prismaClient from '@/lib/prisma'

export default async function Customer() {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        redirect("/")
    }

    const customers = await prismaClient.customer.findMany({
        where: {
            userId: session.user.id
        }
    })

    return (
        <Container>
            <main>
                <div className="flex justify-between items-center px-1">
                    <h1 className="text-3xl font-bold">Meus Clientes</h1>
                    <Link href='/dashboard/customer/new' className="bg-blue-500 text-white p-2 rounded">
                        Novo Cliente
                    </Link>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:grid-cols-3 mt-3">
                    {customers.map(customer => (
                        <CardCustomer
                            key={customer.id}
                            customer={customer}
                        />
                    ))}
                </section>

                {customers.length === 0 && (
                    <p>Não possui clientes cadastrados</p>
                )}



            </main>
        </Container>
    )
}