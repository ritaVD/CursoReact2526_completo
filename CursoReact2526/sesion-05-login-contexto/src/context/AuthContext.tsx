import { createContext, use, useState, type ReactNode } from "react"
interface User {
    email: string
}
interface AuthContestType {
    user: User | null
    login: (email: string, password: string) => boolean
    logout: () => void
}
// creamos el almacen global que podremos usar en cualquier componente
const AuthContext = createContext< AuthContestType|null>(null)

//crear el provider o proveedor que envuelva donde usar el context
export const AuthProvider =({children}: {children: ReactNode}) => {
    const [user, setUser] = useState<User | null>(null)
    const login = (email: string, password: string): boolean => {
        if(email === "admin@admin.com" && password === "1234"){
            setUser({email})
            return true
        }
        return false

    }
    const logout = () => {
        setUser(null)
    }

    const value = {
        user,
        login,
        logout
    }
    return (
        <AuthProvider value={value}>{children}</AuthProvider>
    )
    
}

export function useAuth() {
    const context = use(AuthContext)
    if(context === undefined){
        throw new Error('Error al usar el contexto global')
    }
    return context
}

//para usar el contexto creo un hook personalizado por mi 