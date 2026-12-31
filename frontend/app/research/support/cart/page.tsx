"use client";

import {use, useState} from "react";
import Link from "next/link";


export default function CartPage(){
    const[captchaVersion, setCaptchaVersion] = useState(1);
    const[message, setMessage] = useState("");



    function handleSubmit(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault();

        setMessage("The cart form UI is ready. Form submission is not connected yet.");
    }

}