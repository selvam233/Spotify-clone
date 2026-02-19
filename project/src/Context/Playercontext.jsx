import React from 'react'
import { createContext } from 'react'

export const Playercontext = createContext();
const playercontextprovider=(props)=>{
    const contextValue={

    }
    return (
        <playercontext.provider value={contextValue}>
            {props.children}
        </playercontext.provider>
    )
}
export default playercontextprovider;