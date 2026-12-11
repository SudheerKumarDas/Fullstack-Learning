import Link from "next/link";
import { Home, Settings } from "lucide-react";

export default function Sidebar(){
    return (
        <aside className="w-60 border-r p-5">

            <Link href="/dashboard" className="mb-5 flex gap-2">
                <Home/>
                Dashboard
            </Link>

            <Link href="/dashboard/settings" className="flex gap-2">
                <Settings/>
                Settings
            </Link>

        </aside>
    );
}