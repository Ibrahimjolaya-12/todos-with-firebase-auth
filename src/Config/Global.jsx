import { message } from "antd"

window.tostify=(msg,type)=>  message[type](msg)

window.getRandomId=()=>  Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);

window.isValidEmail= email => /^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/.test(email)