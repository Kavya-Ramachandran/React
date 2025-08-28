import React, { Suspense } from 'react'

const Loading = React.lazy(() => import("./Profilecard"));
const Lazyloading = () => {
    return (
        <div>
            <Suspense fallback={<div>Loadig</div>}>
                <Loading />
            </Suspense>

        </div>
    )
}

export default Lazyloading
