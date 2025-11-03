import { Container } from "@/components/container";
import Link from 'next/link'

export function DashboardHeader(){
    return(
        <Container>
            <header className="w-full bg-gray-900 p-2 my-2 rounded flex gap-4 text-white items-center">
                <Link href='/dashboard' className="hover:text-gray-300 duration-200">
                    Chamados
                </Link>
                <Link href='/dashboard/customer' className="hover:text-gray-300 duration-200">
                    Clientes
                </Link>
            </header>
        </Container>
    )
}