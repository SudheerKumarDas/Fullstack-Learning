import Link from 'next/link'


const page = () => {
  return (
    <div>
        <Link href="/"> Home Page </Link> | 
        <Link href="/about"> About </Link> | 
        <Link href="/contact"> Contact </Link> | 
        <Link href="/dashboard"> Dashboard </Link>
        <a href="/about"> Using HTML Anchor </a>
    </div>
  )
}

export default page