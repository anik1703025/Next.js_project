import Link from "next/link"


const Footer = () => {
  return (
    <div className='mt-16 flex flex-col items-center gap-8 rounded-lg bg-gray-800 p-10 md:flex-row md:items-start md:justify-between  '>
      
      <div className='flex flex-col gap-4  '>
        <Link href="/" className='flex items-center'>
      <img src="/logo.png" alt="TrendLama" width={36} height={36} className='w-6 h-6 md:h-9 md:w-9'/>
      <p className='text-md font-medium text-white'>TRENDLAMA</p>
      </Link>
      <p className="text-gray-400 text-sm">@2025 Trendlama</p>
      <p className="text-gray-400 text-sm">All rights reserved</p>
      </div >

      <div className="flex flex-col text-sm text-gray-400 gap-4">
        <p className="text-md text-white">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy policy</Link>

      </div>

       <div className="flex flex-col text-sm text-gray-400 gap-4">
        <p className="text-md text-white">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy policy</Link>

      </div>

      <div className="flex flex-col text-sm text-gray-400 gap-4">
        <p className="text-md text-white">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy policy</Link>

      </div>


    </div>

    
  )
}

export default Footer
