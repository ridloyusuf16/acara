import { Button, ListBox, ListBoxItem } from "@heroui/react";
import { signOut } from "next-auth/react";
import { CiLogout } from "react-icons/ci";
import { JSX } from "react/jsx-runtime";
import Image from "next/image"
import {useRouter} from "next/router"
import {cn} from "@/utils/cn"

interface SidebarItem {
    key: string,
    label: string,
    href: string,
    icon: JSX.Element
}

interface PropTypes{
    sidebarItems: SidebarItem[],
    isOpen: boolean
}

const DashboardLayoutSidebar = (props: PropTypes) => {
    const {isOpen, sidebarItems} = props;
    const router = useRouter();
    return(
        <div className={cn("fixed z-50 h-screen w-full -translate-x-full max-w-75 flex flex-col justify-between border-r border-default-200 bg-white px-4 py-6 transition-all lg:relative lg:translate-x-0",
            {"translate-x-0" : isOpen}
        )}>
            <div>
                <div className="flex justify-center">
                    <Image
                        src="/images/general/logo.svg"
                        alt="logo"
                        width={180}
                        height={60}
                        className="mb-6 w-32"
                        onClick={() => router.push('/')}
                    />
                </div>
                <div>
                    <ListBox
                        aria-label="Dashboard Menu"
                        items={sidebarItems}
                    >
                        {
                            (item) => (
                                <ListBoxItem key={item.key} 
                                    className={cn("my-1 h-12 text-2xl", {
                                    "bg-danger text-white": router.pathname.startsWith(item.href)
                                     })}
                                     href={item.href}
                                     textValue={item.label}
                                     aria-label={item.label}
                                >
                                    {item.icon}
                                    <p className="text-sm">{item.label}</p>
                                </ListBoxItem>
                            )
                        }
                    </ListBox>
            </div>
            </div>
            <div className="flex items-center p-1">
                <Button 
                fullWidth
                variant="ghost"
                className="text-danger flex justify-start px-2 py-1.5"
                size="lg"
                onPress={() => signOut()}
                >
                    <CiLogout />
                    Logout
                </Button>
            </div>
        </div>
    )
}

export default DashboardLayoutSidebar;