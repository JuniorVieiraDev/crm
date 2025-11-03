import Image from 'next/image'

import heroImg from '@/assets/hero.png'

export default function Home() {
  return (
    <main className='flex items-center flex-col justify-center min-h-[calc(100vh-80px)]'>
      <Image
        src={heroImg}
        alt='Imagem hero'
        width={600}
        className='max-w-sm md:max-w-xl'
      />
    </main>
  );
}
