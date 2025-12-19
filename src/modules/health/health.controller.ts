const healthCheck=async()=>{
    return{
        status:"ok",
        uptime:process.uptime()
    }
}

export default healthCheck