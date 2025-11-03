'use client'

import { useContext } from 'react'
import { CustomerProps } from '@/utils/customer.type'
import { TicketProps } from '@/utils/ticket.type'
import { FiFile, FiCheckSquare } from 'react-icons/fi'
import { api } from '@/lib/api'
import { useRouter } from 'next/navigation'

import { ModalContext } from '@/providers/modal'

interface TicketItemProps {
    ticket: TicketProps;
    customer: CustomerProps | null
}

export function TicketItem({ ticket, customer }: TicketItemProps) {
    const router = useRouter()
    const { handleModalVisible, setDetailTicket } = useContext(ModalContext)

    async function handleChangeStatus() {
        try {
            const response = await api.patch("/api/ticket", {
                id: ticket.id,
            })
            router.refresh()
        } catch (err) {
            console.log(err)
        }
    }

    function handleOpenModal() {
        handleModalVisible()
        setDetailTicket({
            customer: customer,
            ticket: ticket
        })
    }

    return (
        <>
            <tr className='border-b-2 border-b-slate-300 h-16 last:border-b-0 hover:bg-gray-100 duration-300'>
                <td className='text-left pl-1'>{customer?.name}</td>
                <td className='text-left'>{customer?.created_at?.toLocaleDateString("pt-br")}</td>
                <td className='text-left'><span className="bg-green-500 p-1 rounded text-white font-bold">{ticket.status}</span></td>
                <td className='text-left'>
                    <button className='mr-2 hover:cursor-pointer' onClick={handleChangeStatus}><FiCheckSquare size={24} color='#454545' /></button>
                    <button onClick={handleOpenModal} className='hover:cursor-pointer'><FiFile size={24} color='#3b82f6' /></button>
                </td>
            </tr>
        </>
    )
}