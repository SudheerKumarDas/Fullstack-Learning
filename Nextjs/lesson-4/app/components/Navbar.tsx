import Image from "next/image";

export default function Navbar(){
    return (
        <nav className="flex items-center justify-between border-b p-4">

            <div className="flex items-center gap-3">
                <Image
                    src="/logo.png"
                    alt="Logo"
                    width={40}
                    height={40}
                />

                <h1 className="text-xl font-bold">
                    My Application
                </h1>
            </div>

            <p>
                Welcome, User
            </p>
        </nav>
    );
}