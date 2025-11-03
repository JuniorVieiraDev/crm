import { Container } from '@/components/container'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { TicketItem } from '@/app/dashboard/components/ticket'
import prismaClient from '@/lib/prisma'

export default async function Dashboard() {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        redirect("/")
    }

    const tickets = await prismaClient.ticket.findMany({
        where: {
            userId: session.user.id,
            status: "ABERTO"
        },
        include: {
            customer: true
        },
        orderBy: {
            created_at: 'asc'
        }
    })

    return (
        <Container>
            <main className='my-3'>
                <div className='flex justify-between items-center'>
                    <h1 className='text-3xl font-bold'>Chamados</h1>
                    <Link href='/dashboard/new' className='bg-blue-500 p-1 rounded text-white font-bold'>
                        Abrir chamado
                    </Link>
                </div>

                <table className='min-w-full my-2'>
                    <thead>
                        <tr>
                            <th className='font-medium text-left'>Cliente</th>
                            <th className='font-medium text-left'>Data Cadastro</th>
                            <th className='font-medium text-left'>Status</th>
                            <th className='font-medium text-left'>#</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map(ticket => (
                            <TicketItem 
                            key={ticket.id}
                            customer={ticket.customer}
                            ticket={ticket}
                            />
                        ))}
                    </tbody>
                </table>
                {tickets.length === 0 && (
                    <p className='text-gray-500 text-2xl'>Nenhum Ticket Aberto...</p>                
                )}
            </main>
        </Container>
    )
}