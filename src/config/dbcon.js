const mongoose = require('mongoose')

const DBconnect = async()=>{
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL)
        if(connection){
            console.log("mongoDb connect succesfully");
            
        }else{
            console.log("mongoDb is not connected");
            
        }

    } catch (error) {
        console.log(error);
        
    }
}

module.exports=DBconnect