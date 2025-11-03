import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prismaClient from '@/lib/prisma'

export async function DELETE(request: Request) {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        return NextResponse.json({ error: "Não Autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("id")

    if (!userId) {
        return NextResponse.json({ error: "Falha ao deletar" }, { status: 400 })
    }

    const findTickets = await prismaClient.ticket.findFirst({
        where: {
            customerId: userId
        }
    })

    if(findTickets) {
        return NextResponse.json({ error: "Falha ao deletar" }, { status: 400 })
    }

    try {
        await prismaClient.customer.delete({
            where: {
                id: userId as string
            }
        })
        return NextResponse.json({message: "Cliente deletado"})
    } catch (err) {
        console.log(err)
        return NextResponse.json({ error: "Falha ao deletar" }, { status: 400 })
    }

}

//rota para cadastrar um cliente
export async function POST(request: Request) {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        return NextResponse.json({ error: "Não Autorizado" }, { status: 401 })
    }

    const { name, phone, email, address, userId } = await request.json()

    try {
        await prismaClient.customer.create({
            data: {
                name,
                phone,
                email,
                address: address ? address : "",
                userId: userId
            }
        })

        return NextResponse.json({ message: "Cliente cadastrado" })

    } catch (err) {
        return NextResponse.json({ error: "Falhou ao criar novo cliente" }, { status: 400 })
    }

}