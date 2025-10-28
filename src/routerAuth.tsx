import { ReactNode } from "react"
import { Navigate } from "react-router"

interface iprops {
    children: ReactNode
}

export default function RouterAuth(props: iprops) {
    const { children } = props
    const token = localStorage.getItem('token')
    if (!token) {
        return <Navigate to="/login" replace />
    }
    return (
        <>
            {children}
        </>
    )
}