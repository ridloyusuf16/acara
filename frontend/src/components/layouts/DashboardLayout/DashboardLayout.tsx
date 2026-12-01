import { ReactNode, useState } from "react";
import DashboardLayoutSidebar from "./DashboardLayoutSidebar";
import PageHead from "@/components/commons/PageHead";
import { SIDEBAR_ADMIN, SIDEBAR_MEMBER } from "./DashboardLayout.constant";
import {Label, Description, Button}  from "@heroui/react";
import { CiMenuBurger } from "react-icons/ci"
import { RiCloseLargeFill } from "react-icons/ri";

interface PropTypes {
    children: ReactNode
    title?: string,
    description?: string,
    type: string
}

const DashboardLayout = (props: PropTypes) => {
    const {children, title, description, type = 'admin'} = props;
    const [open, setOpen] = useState(false);

    return(
        <>
            <PageHead title={title} />
           <div className="max-w-screen-3xl 3xl:container flex">
                <DashboardLayoutSidebar sidebarItems={type === 'admin' ? SIDEBAR_ADMIN : SIDEBAR_MEMBER} isOpen={open}/>
                <div className="h-screen w-full overflow-y-auto px-8 pt-5">
                    <div className="flex justify-between">
                        <div className="flex flex-col gap-1 pb-4">
                            <Label className="text-2xl">{title}</Label>
                            <Description className="text-sm">{description}</Description>
                        </div>
                        <div className="lg:hidden">
                            <Button
                                variant="ghost"
                                onClick={() => setOpen(!open)}
                            >
                                {
                                    open ? (<RiCloseLargeFill />) : (<CiMenuBurger />)
                                }
                            </Button>
                        </div>
                    </div>
                    {children}
                </div>
           </div>
        </>
    )
}

export default DashboardLayout;