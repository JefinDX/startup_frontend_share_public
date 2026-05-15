import { ErrorMessageCard } from "../ui_custom/error-message-card";

export default function UserSuspendedMessage() {
    return (
        <ErrorMessageCard
            message={"Account Suspended"}
            details={"Your account has been suspended by system admin."}
            onClose={() => { console.log("onClose executed") }}
            showCloseBtn={true}
            autoClose={{ value: false, duration: 30000 }}
            expandCollape={{ display: false, expanded: true }}
        />
    )
}
