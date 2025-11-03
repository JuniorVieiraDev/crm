'use client'
import { MouseEvent, useContext, useRef } from 'react'
import { ModalContext } from '@/providers/modal'


export function ModalTicket() {
    const { handleModalVisible, ticket } = useContext(ModalContext)
    const modalRef = useRef<HTMLDivElement | null>(null)

    const handleModalClick = (e: MouseEvent<HTMLDivElement>) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            handleModalVisible()
        }
    }

    return (
        <div className="absolute bg-gray-900/80 w-full min-h-screen" onClick={handleModalClick}>
            <div className="absolute inset-0 flex items-center justify-center">
                <div ref={modalRef} className="bg-white shadow-lg w-4/5 md:w-1/2 max-w-2xl p-3 rounded">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="font-bold text-lg md:text-2xl">Detalhes:</h1>
                        <button
                            className="bg-red-600 text-white p-2 rounded hover:cursor-pointer hover:bg-red-800 duration-300"
                            onClick={handleModalVisible}
                        >
                            Fechar
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-2">
                        <h2 className="font-bold">Nome:</h2>
                        <p>{ticket?.ticket.name}</p>
                    </div>

                    <div className="flex flex-wrap flex-col mb-2">
                        <h2 className="font-bold">Descrição:</h2>
                        <p>{ticket?.ticket.description}</p>
                    </div>

                    <hr />

                    <div>
                        <h1 className="font-bold text-lg md:text-2xl my-2">Detalhes do Cliente</h1>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-2">
                        <h2 className="font-bold">Nome:</h2>
                        <p>{ticket?.customer?.name}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-2">
                        <h2 className="font-bold">Telefone:</h2>
                        <p>{ticket?.customer?.phone}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-2">
                        <h2 className="font-bold">Email:</h2>
                        <p>{ticket?.customer?.email}</p>
                    </div>

                    {ticket?.customer?.address && (
                        <div className="flex flex-wrap gap-1 mb-2">
                            <h2 className="font-bold">Endereço:</h2>
                            <p>{ticket?.customer?.address}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}