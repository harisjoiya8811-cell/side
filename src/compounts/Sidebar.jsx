import logo from "../assets/WhatsApp Image 2026-04-28 at 2.58.41 AM.jpeg"


export default function Sidebar({children}){
    return(
        <>
        <aside className="h-screen">
            <nav className="h-full flex flex-col bg-white border-r shadow-sm">
                <div className="p-4 pb-2 flex justify-between item-center">
                    <img src="{logo}"/>

                </div>

            </nav>

        </aside>
        </>
    )
}