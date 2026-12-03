import DashboardLayout from "@/components/layouts/DashboardLayout";
import Dashboard from "@/components/views/Member/MemberDashboard";

const DashboardMemberPage = () => {
    return (
        <DashboardLayout title="Dashboard" description="Dashboard Member" type="member">
            <Dashboard />
        </DashboardLayout>
    )
}

export default DashboardMemberPage