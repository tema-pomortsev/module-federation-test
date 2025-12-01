import React, { Suspense } from "react";

const RemoteButton = React.lazy(() => import("remoteApp/Button"));

export default function App() {
    return (
        <div>
            <h1>Host App</h1>
            <Suspense fallback={<div>Loading...</div>}>
                <RemoteButton />
            </Suspense>
        </div>
    );
}
