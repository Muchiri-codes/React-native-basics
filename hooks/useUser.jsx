import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export function useUser(){

  //this grabs all yhe values that the user context provides --user, login register, logout
  const context = useContext(UserContext)

  if(!context){
    throw new Error("useUser must be used within a useProvider")
  }
  return context
} 