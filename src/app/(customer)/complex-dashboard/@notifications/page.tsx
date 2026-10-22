import { Card } from "@/app/component/card";
import Link from "next/link";

export default function Notification() {
    return (

        <Card>
            <div>Notification</div>

            <div>
                <Link href="/complex-dashboard/archived">View Archived Notifications</Link>
            </div>
        </Card>


    );
}