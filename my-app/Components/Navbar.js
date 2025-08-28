import Link from "next/link";

export default function Navbar(){
    return(
        <nav className="bg-green-200 justify-center p-4 text-center space-x-6  shadow-md">
        <Link href={"/"} className="hover:text-blue-600"> Home </Link>
        <Link href={"/Users"} className="hover:text-blue-600"> User List </Link>
        <Link href={"/About"} className="hover:text-blue-600"> About us</Link>
        <Link href={"/Contact"} className="hover:text-blue-600"> Contact Us </Link>
        <Link href={"/Ssg"} className="hover:text-blue-600"> SSG</Link>
        <Link href={"/Ssr"}className="hover:text-blue-600" > SSR</Link>
        <Link href={"/Csr"} className="hove:text-blue-600" >CSR </Link>
        </nav>
    )
}